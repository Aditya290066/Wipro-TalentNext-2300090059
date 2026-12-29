import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Download, Plus, Trash2, Pencil, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { InputField, SearchBar, SelectField } from '../../components/forms/FormField';
import { useAppData } from '../../context/AppDataContext';
import { DEPARTMENTS, SPECIALIZATIONS } from '../../utils/constants';
import { exportToCsv } from '../../utils/formatters';

const EMPTY_STUDENT = {
  fullName: '',
  studentId: '',
  email: '',
  phone: '',
  department: 'CSE',
  specialization: SPECIALIZATIONS[0],
  graduationYear: 2026,
  cgpa: 7.5,
  tenthPercentage: 80,
  twelfthPercentage: 80,
  activeBacklogs: 0,
  clearedBacklogs: 0,
};

export function AdminStudentsPage() {
  const { students, applications, addStudent, updateStudent, updateAcademics, verifyAcademics, deleteStudent } =
    useAppData();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [deptFilter, setDeptFilter] = useState('All');
  const [verifyFilter, setVerifyFilter] = useState('All');
  const [placementFilter, setPlacementFilter] = useState('All');
  const [backlogFilter, setBacklogFilter] = useState('All');
  const [sortBy, setSortBy] = useState('fullName');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_STUDENT);
  const [saving, setSaving] = useState(false);

  const [viewing, setViewing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortBy(col); setSortDir('asc'); }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = students.filter((s) => {
      if (
        q &&
        !s.fullName.toLowerCase().includes(q) &&
        !s.studentId.toLowerCase().includes(q) &&
        !s.email.toLowerCase().includes(q)
      ) return false;
      if (deptFilter !== 'All' && s.department !== deptFilter) return false;
      if (verifyFilter !== 'All' && s.academics.verificationStatus !== verifyFilter) return false;
      if (placementFilter !== 'All' && s.placementStatus !== placementFilter) return false;
      if (backlogFilter === '0' && s.academics.activeBacklogs > 0) return false;
      if (backlogFilter === '1+' && s.academics.activeBacklogs === 0) return false;
      return true;
    });

    return list.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'cgpa') cmp = a.academics.cgpa - b.academics.cgpa;
      else if (sortBy === 'department') cmp = a.department.localeCompare(b.department);
      else cmp = a.fullName.localeCompare(b.fullName);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [students, search, deptFilter, verifyFilter, placementFilter, backlogFilter, sortBy, sortDir]);

  const pageSize = 10;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_STUDENT);
    setFormOpen(true);
  };

  const openEdit = (s) => {
    setEditing(s);
    setForm({
      fullName: s.fullName,
      studentId: s.studentId,
      email: s.email,
      phone: s.phone,
      department: s.department,
      specialization: s.specialization,
      graduationYear: s.graduationYear,
      cgpa: s.academics.cgpa,
      tenthPercentage: s.academics.tenthPercentage,
      twelfthPercentage: s.academics.twelfthPercentage,
      activeBacklogs: s.academics.activeBacklogs,
      clearedBacklogs: s.academics.clearedBacklogs,
    });
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      toast.error('Full name and email are required.');
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await updateStudent(editing.id, {
          fullName: form.fullName,
          phone: form.phone,
          department: form.department,
          specialization: form.specialization,
          graduationYear: Number(form.graduationYear),
        });
        await updateAcademics(
          editing.id,
          {
            ...editing.academics,
            cgpa: Number(form.cgpa),
            tenthPercentage: Number(form.tenthPercentage),
            twelfthPercentage: Number(form.twelfthPercentage),
            activeBacklogs: Number(form.activeBacklogs),
            clearedBacklogs: Number(form.clearedBacklogs),
          },
          { resetVerification: false }
        );
        toast.success('Student record updated.');
      } else {
        await addStudent(form);
        toast.success('Student added successfully.');
      }
      setFormOpen(false);
    } catch (err) {
      toast.error(err.message || 'Unable to save student.');
    } finally {
      setSaving(false);
    }
  };

  const handleVerify = async (s) => {
    try {
      await verifyAcademics(s.id, 'Verified');
      toast.success(`${s.fullName}'s academic records verified.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteStudent(deleteTarget.id);
      toast.success('Student record removed.');
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const handleExport = () => {
    exportToCsv(
      'dreamit-students.csv',
      filtered.map((s) => ({
        StudentID: s.studentId,
        FullName: s.fullName,
        Email: s.email,
        Department: s.department,
        GraduationYear: s.graduationYear,
        CGPA: s.academics.cgpa,
        TenthPct: s.academics.tenthPercentage,
        TwelfthPct: s.academics.twelfthPercentage,
        ActiveBacklogs: s.academics.activeBacklogs,
        Verification: s.academics.verificationStatus,
        PlacementStatus: s.placementStatus,
      }))
    );
    toast.success('Student records exported to CSV.');
  };

  const columns = [
    {
      key: 'fullName',
      label: 'Student',
      sortable: true,
      render: (s) => (
        <div>
          <p className="font-medium text-[#0F172A]">{s.fullName}</p>
          <p className="text-[12px] text-[#64748B]">{s.studentId}</p>
        </div>
      ),
    },
    { key: 'department', label: 'Dept', sortable: true },
    {
      key: 'cgpa',
      label: 'CGPA',
      sortable: true,
      render: (s) => <span className="font-medium tabular-nums">{s.academics.cgpa.toFixed(2)}</span>,
    },
    { key: 'backlogs', label: 'Backlogs', render: (s) => s.academics.activeBacklogs },
    {
      key: 'verified',
      label: 'Verification',
      render: (s) => <StatusBadge status={s.academics.verificationStatus} />,
    },
    {
      key: 'placementStatus',
      label: 'Placement',
      render: (s) => <StatusBadge status={s.placementStatus} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (s) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon" aria-label={`View ${s.fullName}`} onClick={() => setViewing(s)}>
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          {s.academics.verificationStatus !== 'Verified' && (
            <Button variant="secondary" size="xs" onClick={() => handleVerify(s)}>
              <CheckCircle2 className="h-3 w-3 text-[#16A34A]" aria-hidden="true" />
              Verify
            </Button>
          )}
          <Button variant="ghost" size="icon" aria-label={`Edit ${s.fullName}`} onClick={() => openEdit(s)}>
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="icon" aria-label={`Delete ${s.fullName}`} onClick={() => setDeleteTarget(s)}>
            <Trash2 className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Students"
        description="Manage registered students, verify academic records, and export placement rosters."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={handleExport}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export CSV
            </Button>
            <Button variant="primary" size="sm" onClick={openAdd}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Student
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 rounded-[8px] border border-[#E2E8F0] bg-white p-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Name, ID, or email..." />
        <SelectField aria-label="Filter department" options={['All', ...DEPARTMENTS]} value={deptFilter} onChange={(e) => { setDeptFilter(e.target.value); setPage(1); }} />
        <SelectField aria-label="Filter verification" options={['All', 'Verified', 'Pending', 'Rejected']} value={verifyFilter} onChange={(e) => { setVerifyFilter(e.target.value); setPage(1); }} />
        <SelectField aria-label="Filter placement status" options={['All', 'Placed', 'Unplaced']} value={placementFilter} onChange={(e) => { setPlacementFilter(e.target.value); setPage(1); }} />
        <SelectField
          aria-label="Filter backlogs"
          options={[
            { value: 'All', label: 'Any Backlogs' },
            { value: '0', label: '0 Active Backlogs' },
            { value: '1+', label: '1+ Active Backlogs' },
          ]}
          value={backlogFilter}
          onChange={(e) => { setBacklogFilter(e.target.value); setPage(1); }}
        />
      </div>

      <DataTable
        caption="Registered students directory"
        columns={columns}
        rows={paginated}
        sortBy={sortBy}
        sortDir={sortDir}
        onSort={handleSort}
      />
      <Pagination currentPage={page} totalItems={filtered.length} pageSize={pageSize} onPageChange={setPage} />

      {/* Add/Edit Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Edit Student' : 'Add Student'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>
              {editing ? 'Save Changes' : 'Create Student'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField label="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
          <InputField label="Student ID" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} disabled={Boolean(editing)} required />
          <InputField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={Boolean(editing)} required />
          <InputField label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <SelectField label="Department" options={DEPARTMENTS} value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
          <SelectField label="Specialization" options={SPECIALIZATIONS} value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
          <InputField label="CGPA" type="number" step="0.01" min="0" max="10" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} />
          <InputField label="Active Backlogs" type="number" min="0" value={form.activeBacklogs} onChange={(e) => setForm({ ...form, activeBacklogs: e.target.value })} />
          <InputField label="10th %" type="number" step="0.1" min="0" max="100" value={form.tenthPercentage} onChange={(e) => setForm({ ...form, tenthPercentage: e.target.value })} />
          <InputField label="12th %" type="number" step="0.1" min="0" max="100" value={form.twelfthPercentage} onChange={(e) => setForm({ ...form, twelfthPercentage: e.target.value })} />
        </form>
      </Modal>

      {/* View Modal */}
      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.fullName : 'Student Profile'}
        description={viewing ? `${viewing.studentId} · ${viewing.department} · ${viewing.email}` : ''}
        size="lg"
      >
        {viewing && (
          <div className="space-y-4 text-[13px]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div><span className="text-[#64748B] block text-[11px]">CGPA</span><span className="font-semibold">{viewing.academics.cgpa.toFixed(2)}</span></div>
              <div><span className="text-[#64748B] block text-[11px]">10th / 12th</span><span className="font-semibold">{viewing.academics.tenthPercentage}% / {viewing.academics.twelfthPercentage}%</span></div>
              <div><span className="text-[#64748B] block text-[11px]">Active Backlogs</span><span className="font-semibold">{viewing.academics.activeBacklogs}</span></div>
              <div><span className="text-[#64748B] block text-[11px]">Status</span><StatusBadge status={viewing.placementStatus} showDot={false} /></div>
            </div>
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-1">Technical Skills</h3>
              <div className="flex flex-wrap gap-1.5">
                {(viewing.technicalSkills || []).map((sk) => (
                  <span key={sk} className="rounded-[4px] bg-[#F1F5F9] px-2 py-0.5 text-[12px] text-[#334155]">{sk}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-1">Applications ({applications.filter((a) => a.studentId === viewing.id).length})</h3>
              <ul className="divide-y divide-[#E2E8F0] rounded-[6px] border border-[#E2E8F0]">
                {applications.filter((a) => a.studentId === viewing.id).map((a) => (
                  <li key={a.id} className="flex items-center justify-between px-3 py-2">
                    <span>{a.companyName} — {a.driveTitle}</span>
                    <StatusBadge status={a.status} showDot={false} />
                  </li>
                ))}
                {applications.filter((a) => a.studentId === viewing.id).length === 0 && (
                  <li className="px-3 py-2 text-[#64748B]">No applications submitted yet.</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete student record?"
        message={`This will permanently remove ${deleteTarget?.fullName} and related placement records.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
