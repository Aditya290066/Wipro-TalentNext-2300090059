import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { StatCard } from '../../components/common/StatCard';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Tabs } from '../../components/common/Tabs';
import { DataTable } from '../../components/tables/DataTable';
import { InputField, SelectField } from '../../components/forms/FormField';
import { TagInput } from '../../components/forms/TagInput';
import { useAppData } from '../../context/AppDataContext';
import { DEPARTMENTS } from '../../utils/constants';
import { previewEligibilityForStudents } from '../../utils/eligibility';
import { CheckCircle2, ShieldCheck, Users, XCircle } from 'lucide-react';

export function AdminEligibilityPage() {
  const { drives, students, saveEligibilityCriteria } = useAppData();
  const [selectedDriveId, setSelectedDriveId] = useState(drives[0]?.id || '');
  const [tab, setTab] = useState('eligible');
  const [saving, setSaving] = useState(false);

  const [criteria, setCriteria] = useState({
    minCgpa: 7.0,
    minTenthPercentage: 60,
    minTwelfthPercentage: 60,
    maxActiveBacklogs: 0,
    eligibleDepartments: [],
    eligibleGraduationYears: [2026],
    requiredSkills: [],
    requireAcademicVerification: false,
  });

  useEffect(() => {
    const drive = drives.find((d) => d.id === selectedDriveId);
    if (drive?.eligibility) {
      setCriteria(structuredClone(drive.eligibility));
    }
  }, [selectedDriveId, drives]);

  const preview = useMemo(
    () => previewEligibilityForStudents(students, criteria),
    [students, criteria]
  );

  const toggleDept = (dept) => {
    setCriteria((c) => ({
      ...c,
      eligibleDepartments: c.eligibleDepartments.includes(dept)
        ? c.eligibleDepartments.filter((d) => d !== dept)
        : [...c.eligibleDepartments, dept],
    }));
  };

  const handleSave = async () => {
    if (!selectedDriveId) return;
    setSaving(true);
    try {
      await saveEligibilityCriteria(selectedDriveId, criteria);
      toast.success('Eligibility criteria saved and applied to drive.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Eligibility Criteria Configuration"
        description="Configure placement rules and preview live eligible versus ineligible student cohorts."
        actions={
          <Button variant="primary" size="sm" loading={saving} onClick={handleSave} disabled={!selectedDriveId}>
            Save Criteria to Drive
          </Button>
        }
      />

      <Card>
        <CardHeader title="Select Drive & Configure Rules" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <SelectField
            label="Placement drive"
            className="lg:col-span-2"
            options={drives.map((d) => ({ value: d.id, label: `${d.companyName} — ${d.title}` }))}
            value={selectedDriveId}
            onChange={(e) => setSelectedDriveId(e.target.value)}
          />
          <InputField
            label="Min CGPA"
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={criteria.minCgpa}
            onChange={(e) => setCriteria({ ...criteria, minCgpa: Number(e.target.value) })}
          />
          <InputField
            label="Min 10th %"
            type="number"
            min="0"
            max="100"
            value={criteria.minTenthPercentage}
            onChange={(e) => setCriteria({ ...criteria, minTenthPercentage: Number(e.target.value) })}
          />
          <InputField
            label="Min 12th %"
            type="number"
            min="0"
            max="100"
            value={criteria.minTwelfthPercentage}
            onChange={(e) => setCriteria({ ...criteria, minTwelfthPercentage: Number(e.target.value) })}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InputField
            label="Max active backlogs"
            type="number"
            min="0"
            value={criteria.maxActiveBacklogs}
            onChange={(e) => setCriteria({ ...criteria, maxActiveBacklogs: Number(e.target.value) })}
          />
          <div className="lg:col-span-2">
            <TagInput
              label="Required skills (optional)"
              values={criteria.requiredSkills || []}
              onChange={(vals) => setCriteria({ ...criteria, requiredSkills: vals })}
              placeholder="e.g., Java, SQL"
            />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-[13px] font-medium text-[#0F172A] mb-2">
            Eligible Departments (leave all unchecked for all departments)
          </p>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => {
              const checked = (criteria.eligibleDepartments || []).includes(dept);
              return (
                <label
                  key={dept}
                  className={`inline-flex items-center rounded-[6px] border px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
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

        <label className="mt-4 inline-flex items-center gap-2 text-[13px] text-[#475569] cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(criteria.requireAcademicVerification)}
            onChange={(e) => setCriteria({ ...criteria, requireAcademicVerification: e.target.checked })}
            className="h-4 w-4 rounded border-[#CBD5E1]"
          />
          Require academic record verification
        </label>
      </Card>

      {/* Live Preview Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value={preview.totalStudents} icon={Users} />
        <StatCard label="Eligible Students" value={preview.eligibleCount} icon={CheckCircle2} />
        <StatCard label="Ineligible Students" value={preview.ineligibleCount} icon={XCircle} />
        <StatCard label="Eligibility Rate" value={`${preview.eligibilityPercentage}%`} icon={ShieldCheck} />
      </div>

      <Card>
        <Tabs
          activeTab={tab}
          onChange={setTab}
          className="mb-4"
          tabs={[
            { id: 'eligible', label: 'Eligible Students', count: preview.eligibleCount },
            { id: 'ineligible', label: 'Ineligible Students', count: preview.ineligibleCount },
          ]}
        />

        {tab === 'eligible' ? (
          <DataTable
            caption="Eligible students preview"
            rowKey={(r) => r.student.id}
            rows={preview.eligibleStudents}
            columns={[
              { key: 'name', label: 'Student', render: (r) => (<div><p className="font-medium">{r.student.fullName}</p><p className="text-[12px] text-[#64748B]">{r.student.studentId}</p></div>) },
              { key: 'dept', label: 'Department', render: (r) => r.student.department },
              { key: 'cgpa', label: 'CGPA', render: (r) => r.student.academics.cgpa.toFixed(2) },
              { key: 'backlogs', label: 'Backlogs', render: (r) => r.student.academics.activeBacklogs },
              { key: 'verified', label: 'Verification', render: (r) => <StatusBadge status={r.student.academics.verificationStatus} /> },
            ]}
          />
        ) : (
          <DataTable
            caption="Ineligible students preview"
            rowKey={(r) => r.student.id}
            rows={preview.ineligibleStudents}
            columns={[
              { key: 'name', label: 'Student', render: (r) => (<div><p className="font-medium">{r.student.fullName}</p><p className="text-[12px] text-[#64748B]">{r.student.studentId}</p></div>) },
              { key: 'dept', label: 'Department', render: (r) => r.student.department },
              { key: 'cgpa', label: 'CGPA', render: (r) => r.student.academics.cgpa.toFixed(2) },
              {
                key: 'reasons',
                label: 'Reasons for Ineligibility',
                render: (r) => (
                  <ul className="list-disc pl-4 text-[12px] text-[#B91C1C] space-y-0.5">
                    {r.reasons.map((msg) => <li key={msg}>{msg}</li>)}
                  </ul>
                ),
              },
            ]}
          />
        )}
      </Card>
    </div>
  );
}
