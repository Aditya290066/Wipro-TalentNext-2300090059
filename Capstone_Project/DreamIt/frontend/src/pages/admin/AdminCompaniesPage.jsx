import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { InputField, SearchBar, SelectField, TextAreaField } from '../../components/forms/FormField';
import { useAppData } from '../../context/AppDataContext';

const EMPTY = {
  name: '',
  industry: '',
  website: '',
  headquarters: '',
  description: '',
  hrContact: '',
  email: '',
  phone: '',
  status: 'Active',
};

export function AdminCompaniesPage() {
  const { companies, drives, addCompany, updateCompany, deleteCompany } = useAppData();
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const filtered = companies.filter((c) => {
    const q = search.trim().toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q);
  });

  const openAdd = () => { setEditing(null); setForm(EMPTY); setFormOpen(true); };
  const openEdit = (c) => { setEditing(c); setForm({ ...c }); setFormOpen(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Company name is required.'); return; }
    setSaving(true);
    try {
      if (editing) {
        await updateCompany(editing.id, form);
        toast.success('Company updated.');
      } else {
        await addCompany(form);
        toast.success('Company registered.');
      }
      setFormOpen(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteCompany(deleteTarget.id);
      toast.success('Company deleted.');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Companies"
        description="Maintain recruiting organizations and protect companies with active placement drives."
        actions={
          <Button variant="primary" size="sm" onClick={openAdd}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Company
          </Button>
        }
      />

      <SearchBar value={search} onChange={setSearch} placeholder="Search companies or industry..." className="max-w-sm" />

      <DataTable
        caption="Registered recruiting companies"
        rows={filtered}
        columns={[
          {
            key: 'name',
            label: 'Company',
            render: (c) => (
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#F1F5F9] text-[11px] font-semibold">
                  {c.initials}
                </span>
                <div>
                  <p className="font-medium text-[#0F172A]">{c.name}</p>
                  <p className="text-[12px] text-[#64748B]">{c.headquarters}</p>
                </div>
              </div>
            ),
          },
          { key: 'industry', label: 'Industry' },
          { key: 'hrContact', label: 'HR Contact' },
          { key: 'email', label: 'Email', cellClassName: 'text-[#475569]' },
          {
            key: 'drives',
            label: 'Drives',
            render: (c) => drives.filter((d) => d.companyId === c.id).length,
          },
          { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
          {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            render: (c) => (
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${c.name}`} onClick={() => openEdit(c)}>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${c.name}`} onClick={() => setDeleteTarget(c)}>
                  <Trash2 className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                </Button>
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Edit Company' : 'Add Company'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>Save Company</Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField label="Company name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <InputField label="Industry" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
          <InputField label="Website" type="url" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
          <InputField label="Headquarters" value={form.headquarters} onChange={(e) => setForm({ ...form, headquarters: e.target.value })} />
          <InputField label="HR Contact" value={form.hrContact} onChange={(e) => setForm({ ...form, hrContact: e.target.value })} />
          <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <InputField label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <SelectField label="Status" options={['Active', 'Inactive']} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
          <TextAreaField label="Description" className="sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete company?"
        message={`Attempt to remove ${deleteTarget?.name}. Companies with active or upcoming placement drives are protected from deletion.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
