import React, { useMemo, useState } from 'react';
import { Plus, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import { Modal } from '../../components/common/Modal';
import { InputField, SelectField, TextAreaField } from '../../components/forms/FormField';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { DEPARTMENTS, DRIVE_STATUSES, EMPLOYMENT_TYPES } from '../../utils/constants';
import { daysFromToday, formatDate, formatPackage } from '../../utils/formatters';
import { validateDriveForm } from '../../utils/validation';
import { evaluateEligibility } from '../../utils/eligibility';

export function AdminDrivesPage({ recruiterOnly = false }) {
  const { user } = useAuth();
  const { companies, drives, students, applications, addDrive, updateDrive } = useAppData();

  const scopedDrives = useMemo(
    () => (recruiterOnly ? drives.filter((d) => d.companyId === user?.companyId) : drives),
    [drives, recruiterOnly, user]
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const emptyForm = {
    companyId: recruiterOnly ? user?.companyId || '' : companies[0]?.id || '',
    title: '',
    description: '',
    responsibilities: '',
    ctcLpa: '',
    location: 'Bengaluru',
    employmentType: 'Full-Time',
    requiredSkillsText: 'Java, SQL',
    vacancies: 10,
    registrationStartDate: daysFromToday(0),
    applicationDeadline: daysFromToday(14),
    driveDate: daysFromToday(21),
    selectionRoundsText: 'Aptitude Test, Technical Interview, HR Interview',
    status: 'Open',
    minCgpa: 7.0,
    minTenthPercentage: 60,
    minTwelfthPercentage: 60,
    maxActiveBacklogs: 0,
    eligibleDepartments: ['CSE', 'CSIT', 'IT', 'AI & ML'],
    requireAcademicVerification: false,
  };

  const [form, setForm] = useState(emptyForm);

  const openCreate = () => {
    setEditing(null);
    setErrors({});
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (d) => {
    setEditing(d);
    setErrors({});
    setForm({
      companyId: d.companyId,
      title: d.title,
      description: d.description,
      responsibilities: d.responsibilities || '',
      ctcLpa: d.ctcLpa,
      location: d.location,
      employmentType: d.employmentType,
      requiredSkillsText: (d.requiredSkills || []).join(', '),
      vacancies: d.vacancies,
      registrationStartDate: d.registrationStartDate,
      applicationDeadline: d.applicationDeadline,
      driveDate: d.driveDate,
      selectionRoundsText: (d.selectionRounds || []).join(', '),
      status: d.status,
      minCgpa: d.eligibility.minCgpa,
      minTenthPercentage: d.eligibility.minTenthPercentage,
      minTwelfthPercentage: d.eligibility.minTwelfthPercentage,
      maxActiveBacklogs: d.eligibility.maxActiveBacklogs,
      eligibleDepartments: d.eligibility.eligibleDepartments || [],
      requireAcademicVerification: Boolean(d.eligibility.requireAcademicVerification),
    });
    setFormOpen(true);
  };

  const toggleDept = (dept) => {
    setForm((f) => ({
      ...f,
      eligibleDepartments: f.eligibleDepartments.includes(dept)
        ? f.eligibleDepartments.filter((d) => d !== dept)
        : [...f.eligibleDepartments, dept],
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validateDriveForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      const payload = {
        companyId: form.companyId,
        title: form.title.trim(),
        description: form.description.trim(),
        responsibilities: form.responsibilities.trim(),
        ctcLpa: Number(form.ctcLpa),
        location: form.location.trim(),
        employmentType: form.employmentType,
        requiredSkills: form.requiredSkillsText.split(',').map((s) => s.trim()).filter(Boolean),
        vacancies: Number(form.vacancies),
        registrationStartDate: form.registrationStartDate,
        applicationDeadline: form.applicationDeadline,
        driveDate: form.driveDate,
        selectionRounds: form.selectionRoundsText.split(',').map((s) => s.trim()).filter(Boolean),
        status: form.status,
        eligibility: {
          minCgpa: Number(form.minCgpa),
          minTenthPercentage: Number(form.minTenthPercentage),
          minTwelfthPercentage: Number(form.minTwelfthPercentage),
          maxActiveBacklogs: Number(form.maxActiveBacklogs),
          eligibleDepartments: form.eligibleDepartments,
          eligibleGraduationYears: [2026],
          requiredSkills: [],
          requireAcademicVerification: Boolean(form.requireAcademicVerification),
        },
      };

      if (editing) {
        await updateDrive(editing.id, payload);
        toast.success('Placement drive updated.');
      } else {
        await addDrive(payload);
        toast.success('Placement drive published and eligible students notified.');
      }
      setFormOpen(false);
    } catch (err) {
      toast.error(err.message || 'Unable to save placement drive.');
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (drive, status) => {
    try {
      await updateDrive(drive.id, { status });
      toast.success(`Drive marked as ${status}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Placement Drives"
        description={
          recruiterOnly
            ? `Create and manage placement drives for ${user?.companyName || 'your company'}.`
            : 'Create, update, close, cancel, or archive campus placement drives.'
        }
        actions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Create Drive
          </Button>
        }
      />

      <DataTable
        caption="Placement drives management"
        rows={scopedDrives}
        columns={[
          { key: 'companyName', label: 'Company', render: (d) => <span className="font-medium">{d.companyName}</span> },
          { key: 'title', label: 'Job Title' },
          { key: 'ctcLpa', label: 'Package', render: (d) => formatPackage(d.ctcLpa) },
          { key: 'cutoff', label: 'Min CGPA', render: (d) => d.eligibility.minCgpa.toFixed(1) },
          {
            key: 'eligibleCount',
            label: 'Eligible',
            render: (d) => students.filter((s) => evaluateEligibility(s, d).eligible).length,
          },
          {
            key: 'applicants',
            label: 'Applicants',
            render: (d) => applications.filter((a) => a.driveId === d.id).length,
          },
          { key: 'deadline', label: 'Deadline', render: (d) => formatDate(d.applicationDeadline) },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
          {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            render: (d) => (
              <div className="flex justify-end gap-1.5">
                <Button variant="ghost" size="icon" aria-label={`Edit ${d.title}`} onClick={() => openEdit(d)}>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                {d.status === 'Open' && (
                  <Button variant="secondary" size="xs" onClick={() => changeStatus(d, 'Closed')}>
                    Close
                  </Button>
                )}
                {!recruiterOnly && d.status === 'Closed' && (
                  <Button variant="secondary" size="xs" onClick={() => changeStatus(d, 'Archived')}>
                    Archive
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
        title={editing ? 'Edit Placement Drive' : 'Create Placement Drive'}
        size="xl"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>
              {editing ? 'Update Drive' : 'Publish Drive'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            label="Company"
            options={companies
              .filter((c) => !recruiterOnly || c.id === user?.companyId)
              .map((c) => ({ value: c.id, label: c.name }))}
            value={form.companyId}
            disabled={recruiterOnly}
            onChange={(e) => setForm({ ...form, companyId: e.target.value })}
            error={errors.companyId}
            required
          />
          <InputField label="Job title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} error={errors.title} required />
          <TextAreaField label="Job description" className="sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} error={errors.description} required />
          <TextAreaField label="Responsibilities" className="sm:col-span-2" rows={2} value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })} />
          <InputField label="CTC (LPA)" type="number" step="0.1" value={form.ctcLpa} onChange={(e) => setForm({ ...form, ctcLpa: e.target.value })} error={errors.ctcLpa} required />
          <InputField label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} error={errors.location} required />
          <SelectField label="Employment type" options={EMPLOYMENT_TYPES} value={form.employmentType} onChange={(e) => setForm({ ...form, employmentType: e.target.value })} />
          <InputField label="Vacancies" type="number" min="1" value={form.vacancies} onChange={(e) => setForm({ ...form, vacancies: e.target.value })} error={errors.vacancies} />
          <InputField label="Registration start date" type="date" value={form.registrationStartDate} onChange={(e) => setForm({ ...form, registrationStartDate: e.target.value })} error={errors.registrationStartDate} required />
          <InputField label="Application deadline" type="date" value={form.applicationDeadline} onChange={(e) => setForm({ ...form, applicationDeadline: e.target.value })} error={errors.applicationDeadline} required />
          <InputField label="Drive date" type="date" value={form.driveDate} onChange={(e) => setForm({ ...form, driveDate: e.target.value })} error={errors.driveDate} required />
          <SelectField label="Status" options={DRIVE_STATUSES} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
          <InputField label="Required skills (comma-separated)" value={form.requiredSkillsText} onChange={(e) => setForm({ ...form, requiredSkillsText: e.target.value })} />
          <InputField label="Selection rounds (comma-separated)" value={form.selectionRoundsText} onChange={(e) => setForm({ ...form, selectionRoundsText: e.target.value })} />

          <div className="sm:col-span-2 border-t border-[#E2E8F0] pt-4 mt-1">
            <h3 className="text-[14px] font-semibold text-[#0F172A] mb-3">Eligibility Criteria</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <InputField label="Min CGPA" type="number" step="0.1" min="0" max="10" value={form.minCgpa} onChange={(e) => setForm({ ...form, minCgpa: e.target.value })} error={errors.minCgpa} />
              <InputField label="Min 10th %" type="number" min="0" max="100" value={form.minTenthPercentage} onChange={(e) => setForm({ ...form, minTenthPercentage: e.target.value })} />
              <InputField label="Min 12th %" type="number" min="0" max="100" value={form.minTwelfthPercentage} onChange={(e) => setForm({ ...form, minTwelfthPercentage: e.target.value })} />
              <InputField label="Max Active Backlogs" type="number" min="0" value={form.maxActiveBacklogs} onChange={(e) => setForm({ ...form, maxActiveBacklogs: e.target.value })} />
            </div>
            <div className="mt-3">
              <p className="text-[13px] font-medium text-[#0F172A] mb-1.5">Eligible Departments</p>
              <div className="flex flex-wrap gap-2">
                {DEPARTMENTS.map((dept) => {
                  const checked = form.eligibleDepartments.includes(dept);
                  return (
                    <label
                      key={dept}
                      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-[12px] cursor-pointer ${
                        checked ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]' : 'border-[#E2E8F0] bg-white text-[#475569]'
                      }`}
                    >
                      <input type="checkbox" checked={checked} onChange={() => toggleDept(dept)} className="visually-hidden" />
                      {dept}
                    </label>
                  );
                })}
              </div>
            </div>
            <label className="mt-3 inline-flex items-center gap-2 text-[13px] text-[#475569] cursor-pointer">
              <input
                type="checkbox"
                checked={form.requireAcademicVerification}
                onChange={(e) => setForm({ ...form, requireAcademicVerification: e.target.checked })}
                className="h-4 w-4 rounded border-[#CBD5E1]"
              />
              Require verified academic records
            </label>
          </div>
        </form>
      </Modal>
    </div>
  );
}
