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
import { TEST_TYPES } from '../../utils/constants';
import { daysFromToday, formatDate } from '../../utils/formatters';
import { validateTestResult } from '../../utils/validation';

export function AdminTestsPage({ recruiterOnly = false }) {
  const { user } = useAuth();
  const { students, companies, applications, testResults, saveTestResult } = useAppData();

  const [companyFilter, setCompanyFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const scopedApps = useMemo(
    () => (recruiterOnly ? applications.filter((a) => a.companyId === user?.companyId) : applications),
    [applications, recruiterOnly, user]
  );

  const [form, setForm] = useState({
    applicationId: '',
    testType: 'Aptitude Test',
    testDate: daysFromToday(0),
    score: '',
    maxMarks: 100,
    qualifyingMarks: 60,
    feedback: '',
    published: true,
  });

  const filtered = useMemo(() => {
    return testResults.filter((t) => {
      if (recruiterOnly && t.companyId !== user?.companyId) return false;
      if (!recruiterOnly && companyFilter !== 'All' && t.companyId !== companyFilter) return false;
      return true;
    });
  }, [testResults, recruiterOnly, user, companyFilter]);

  const openCreate = () => {
    setErrors({});
    setForm({
      applicationId: scopedApps[0]?.id || '',
      testType: 'Aptitude Test',
      testDate: daysFromToday(0),
      score: '',
      maxMarks: 100,
      qualifyingMarks: 60,
      feedback: '',
      published: true,
    });
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = validateTestResult(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSaving(true);
    try {
      await saveTestResult(form);
      toast.success('Test result published and student notified.');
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
        title="Test Results"
        description={
          recruiterOnly
            ? 'Publish aptitude and technical test scores with automatic qualification calculation.'
            : 'Review aptitude and technical assessment results across participating companies.'
        }
        actions={
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Record Test Result
          </Button>
        }
      />

      {!recruiterOnly && (
        <div className="max-w-xs">
          <SelectField
            aria-label="Filter by company"
            options={[{ value: 'All', label: 'All Companies' }, ...companies.map((c) => ({ value: c.id, label: c.name }))]}
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
          />
        </div>
      )}

      <DataTable
        caption="Test results table"
        rows={filtered}
        columns={[
          {
            key: 'student',
            label: 'Student',
            render: (r) => students.find((s) => s.id === r.studentId)?.fullName || r.studentId,
          },
          { key: 'companyName', label: 'Company', render: (r) => <span className="font-medium">{r.companyName}</span> },
          { key: 'testType', label: 'Test Type' },
          { key: 'testDate', label: 'Date', render: (r) => formatDate(r.testDate) },
          { key: 'score', label: 'Score', render: (r) => <span className="font-semibold tabular-nums">{r.score} / {r.maxMarks}</span> },
          { key: 'qualifying', label: 'Qualifying', render: (r) => r.qualifyingMarks },
          { key: 'qualified', label: 'Status', render: (r) => <StatusBadge status={r.qualified ? 'Qualified' : 'Not Qualified'} /> },
          { key: 'feedback', label: 'Feedback', cellClassName: 'max-w-[200px] text-[#475569]' },
        ]}
      />

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Publish Test Result"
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
            options={scopedApps.map((a) => ({
              value: a.id,
              label: `${a.studentName} — ${a.companyName} (${a.driveTitle})`,
            }))}
            value={form.applicationId}
            onChange={(e) => setForm({ ...form, applicationId: e.target.value })}
            error={errors.applicationId}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Test type"
              options={TEST_TYPES}
              value={form.testType}
              onChange={(e) => setForm({ ...form, testType: e.target.value })}
            />
            <InputField
              label="Test date"
              type="date"
              value={form.testDate}
              onChange={(e) => setForm({ ...form, testDate: e.target.value })}
              error={errors.testDate}
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <InputField label="Score" type="number" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} error={errors.score} required />
            <InputField label="Max marks" type="number" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} error={errors.maxMarks} required />
            <InputField label="Qualifying" type="number" value={form.qualifyingMarks} onChange={(e) => setForm({ ...form, qualifyingMarks: e.target.value })} error={errors.qualifyingMarks} required />
          </div>
          <TextAreaField label="Feedback" rows={2} value={form.feedback} onChange={(e) => setForm({ ...form, feedback: e.target.value })} />
        </form>
      </Modal>
    </div>
  );
}
