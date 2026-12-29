import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import { Modal } from '../../components/common/Modal';
import { InputField, SelectField, TextAreaField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { OFFER_STATUSES } from '../../utils/constants';
import { daysFromToday, formatDate, formatPackage } from '../../utils/formatters';
import { validateSelectionResult } from '../../utils/validation';

export function AdminResultsPage({ recruiterOnly = false }) {
  const { user } = useAuth();
  const { applications, drives, selectionResults, saveSelectionResult } = useAppData();

  const [formOpen, setFormOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const scopedApps = useMemo(
    () => (recruiterOnly ? applications.filter((a) => a.companyId === user?.companyId) : applications),
    [applications, recruiterOnly, user]
  );

  const filtered = useMemo(
    () =>
      recruiterOnly
        ? selectionResults.filter((r) => r.companyId === user?.companyId)
        : selectionResults,
    [selectionResults, recruiterOnly, user]
  );

  const [form, setForm] = useState({
    applicationId: '',
    outcome: 'Selected',
    packageLpa: '',
    offerStatus: 'Pending',
    selectionDate: daysFromToday(0),
    feedback: '',
    published: true,
  });

  const openPublish = () => {
    const firstApp = scopedApps[0];
    const firstDrive = firstApp ? drives.find((d) => d.id === firstApp.driveId) : null;
    setErrors({});
    setForm({
      applicationId: firstApp?.id || '',
      outcome: 'Selected',
      packageLpa: firstDrive?.ctcLpa || '',
      offerStatus: 'Pending',
      selectionDate: daysFromToday(0),
      feedback: '',
      published: true,
    });
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validateSelectionResult(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    try {
      await saveSelectionResult(form);
      toast.success('Selection result published. Dashboards and analytics updated.');
      setFormOpen(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={recruiterOnly ? 'Selection Results' : 'Placement Results'}
        description="Publish final candidate selections. Published selections automatically update student status, notifications, and placement analytics."
        actions={
          <Button variant="primary" size="sm" onClick={openPublish}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Publish Result
          </Button>
        }
      />

      <DataTable
        caption="Final placement and selection results"
        rows={filtered}
        columns={[
          { key: 'studentName', label: 'Student', render: (r) => (<div><p className="font-medium">{r.studentName}</p><p className="text-[12px] text-[#64748B]">{r.department}</p></div>) },
          { key: 'companyName', label: 'Company', render: (r) => <span className="font-medium">{r.companyName}</span> },
          { key: 'driveTitle', label: 'Role' },
          { key: 'outcome', label: 'Result', render: (r) => <StatusBadge status={r.outcome} /> },
          { key: 'packageLpa', label: 'Package', render: (r) => r.outcome === 'Selected' ? formatPackage(r.packageLpa) : '—' },
          { key: 'selectionDate', label: 'Date', render: (r) => formatDate(r.selectionDate) },
          { key: 'offerStatus', label: 'Offer Status', render: (r) => <StatusBadge status={r.offerStatus} showDot={false} /> },
        ]}
      />

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Publish Final Selection Result"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>Publish Result</Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="space-y-4">
          <SelectField
            label="Applicant"
            options={scopedApps.map((a) => ({ value: a.id, label: `${a.studentName} — ${a.companyName} (${a.driveTitle})` }))}
            value={form.applicationId}
            onChange={(e) => {
              const app = scopedApps.find((a) => a.id === e.target.value);
              const drv = app ? drives.find((d) => d.id === app.driveId) : null;
              setForm({ ...form, applicationId: e.target.value, packageLpa: drv?.ctcLpa || form.packageLpa });
            }}
            error={errors.applicationId}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Outcome"
              options={['Selected', 'Rejected']}
              value={form.outcome}
              onChange={(e) => setForm({ ...form, outcome: e.target.value })}
            />
            <InputField
              label="Selection date"
              type="date"
              value={form.selectionDate}
              onChange={(e) => setForm({ ...form, selectionDate: e.target.value })}
            />
          </div>
          {form.outcome === 'Selected' && (
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="Offered package (LPA)"
                type="number"
                step="0.1"
                value={form.packageLpa}
                onChange={(e) => setForm({ ...form, packageLpa: e.target.value })}
                error={errors.packageLpa}
                required
              />
              <SelectField
                label="Offer status"
                options={OFFER_STATUSES}
                value={form.offerStatus}
                onChange={(e) => setForm({ ...form, offerStatus: e.target.value })}
              />
            </div>
          )}
          <TextAreaField
            label="Selection feedback"
            rows={2}
            value={form.feedback}
            onChange={(e) => setForm({ ...form, feedback: e.target.value })}
          />
        </form>
      </Modal>
    </div>
  );
}
