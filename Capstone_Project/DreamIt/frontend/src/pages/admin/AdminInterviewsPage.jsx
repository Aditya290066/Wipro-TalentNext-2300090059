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
import { INTERVIEW_MODES, INTERVIEW_STATUSES, INTERVIEW_TYPES } from '../../utils/constants';
import { daysFromToday, formatDate } from '../../utils/formatters';
import { validateInterviewForm } from '../../utils/validation';

export function AdminInterviewsPage({ recruiterOnly = false }) {
  const { user } = useAuth();
  const { applications, interviews, saveInterview } = useAppData();

  const [statusFilter, setStatusFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const scopedApps = useMemo(
    () => (recruiterOnly ? applications.filter((a) => a.companyId === user?.companyId) : applications),
    [applications, recruiterOnly, user]
  );

  const [form, setForm] = useState({
    applicationId: '',
    roundName: 'Technical Interview 1',
    interviewType: 'Technical Interview',
    date: daysFromToday(3),
    time: '11:00',
    mode: 'Online',
    venue: '',
    meetingLink: 'https://meet.example/dreamit-interview',
    instructions: '',
    feedback: '',
    status: 'Scheduled',
  });

  const filtered = useMemo(() => {
    return interviews.filter((i) => {
      if (recruiterOnly && i.companyId !== user?.companyId) return false;
      if (statusFilter !== 'All' && i.status !== statusFilter) return false;
      return true;
    });
  }, [interviews, recruiterOnly, user, statusFilter]);

  const openSchedule = () => {
    setEditing(null);
    setErrors({});
    setForm({
      applicationId: scopedApps[0]?.id || '',
      roundName: 'Technical Interview 1',
      interviewType: 'Technical Interview',
      date: daysFromToday(3),
      time: '11:00',
      mode: 'Online',
      venue: '',
      meetingLink: 'https://meet.example/dreamit-interview',
      instructions: '',
      feedback: '',
      status: 'Scheduled',
    });
    setFormOpen(true);
  };

  const openEdit = (iv) => {
    setEditing(iv);
    setErrors({});
    setForm({ ...iv });
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validateInterviewForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    try {
      await saveInterview(editing ? { ...form, id: editing.id } : form);
      toast.success(editing ? 'Interview updated and student notified.' : 'Interview scheduled and student notified.');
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
        title="Interviews"
        description="Schedule, reschedule, cancel, and complete campus interview rounds."
        actions={
          <Button variant="primary" size="sm" onClick={openSchedule}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Schedule Interview
          </Button>
        }
      />

      <div className="max-w-xs">
        <SelectField
          aria-label="Filter interview status"
          options={['All', ...INTERVIEW_STATUSES]}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        />
      </div>

      <DataTable
        caption="Interview schedules"
        rows={filtered}
        columns={[
          { key: 'studentName', label: 'Candidate', render: (i) => <span className="font-medium">{i.studentName}</span> },
          { key: 'companyName', label: 'Company' },
          { key: 'roundName', label: 'Round', render: (i) => (<div><p>{i.roundName}</p><p className="text-[12px] text-[#64748B]">{i.interviewType}</p></div>) },
          { key: 'date', label: 'Date & Time', render: (i) => `${formatDate(i.date)} · ${i.time}` },
          { key: 'mode', label: 'Mode' },
          { key: 'status', label: 'Status', render: (i) => <StatusBadge status={i.status} /> },
          {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            render: (i) => (
              <div className="flex justify-end gap-1.5">
                <Button variant="secondary" size="xs" onClick={() => openEdit(i)}>
                  Manage
                </Button>
                {i.status === 'Scheduled' && (
                  <Button
                    variant="primary"
                    size="xs"
                    onClick={async () => {
                      await saveInterview({ ...i, status: 'Completed' });
                      toast.success('Interview marked as completed.');
                    }}
                  >
                    Complete
                  </Button>
                )}
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Update Interview' : 'Schedule Interview'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>Save Interview</Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            label="Applicant"
            className="sm:col-span-2"
            options={scopedApps.map((a) => ({ value: a.id, label: `${a.studentName} — ${a.companyName} (${a.driveTitle})` }))}
            value={form.applicationId}
            disabled={Boolean(editing)}
            onChange={(e) => setForm({ ...form, applicationId: e.target.value })}
            error={errors.applicationId}
            required
          />
          <InputField label="Round name" value={form.roundName} onChange={(e) => setForm({ ...form, roundName: e.target.value })} error={errors.roundName} required />
          <SelectField label="Interview type" options={INTERVIEW_TYPES} value={form.interviewType} onChange={(e) => setForm({ ...form, interviewType: e.target.value })} />
          <InputField label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} error={errors.date} required />
          <InputField label="Time" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} error={errors.time} required />
          <SelectField label="Mode" options={INTERVIEW_MODES} value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })} />
          <SelectField label="Status" options={INTERVIEW_STATUSES} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
          {form.mode === 'Online' ? (
            <InputField label="Meeting link" className="sm:col-span-2" type="url" value={form.meetingLink} onChange={(e) => setForm({ ...form, meetingLink: e.target.value })} error={errors.meetingLink} required />
          ) : (
            <InputField label="Venue" className="sm:col-span-2" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} error={errors.venue} required />
          )}
          <TextAreaField label="Instructions" className="sm:col-span-2" rows={2} value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} />
          {editing && (
            <TextAreaField label="Interview feedback" className="sm:col-span-2" rows={2} value={form.feedback || ''} onChange={(e) => setForm({ ...form, feedback: e.target.value })} />
          )}
        </form>
      </Modal>
    </div>
  );
}
