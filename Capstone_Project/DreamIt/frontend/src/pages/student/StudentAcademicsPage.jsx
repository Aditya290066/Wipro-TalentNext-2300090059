import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { InputField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { validateAcademics } from '../../utils/validation';

export function StudentAcademicsPage() {
  const { user } = useAuth();
  const { students, updateAcademics } = useAppData();

  const student = useMemo(
    () => students.find((s) => s.id === (user?.studentId || user?.id)),
    [students, user]
  );

  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (student?.academics) {
      setForm({
        ...structuredClone(student.academics),
        semesterSgpa:
          student.academics.semesterSgpa?.length > 0
            ? structuredClone(student.academics.semesterSgpa)
            : [1, 2, 3, 4, 5, 6].map((sem) => ({ semester: sem, sgpa: '' })),
      });
    }
  }, [student]);

  if (!form) {
    return <p className="text-[14px] text-[#64748B]">Loading academic details...</p>;
  }

  const handleSgpaChange = (index, value) => {
    const next = [...form.semesterSgpa];
    next[index] = { ...next[index], sgpa: value };
    setForm({ ...form, semesterSgpa: next });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateAcademics(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      await updateAcademics(student.id, form, { resetVerification: true });
      toast.success('Academic details saved and marked Pending verification.');
    } catch (err) {
      toast.error(err.message || 'Failed to update academic details.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <PageHeader
        title="Academic Details"
        description="Saving changes automatically marks your academic record as Pending until re-verified by the Placement Officer."
        actions={
          <div className="flex items-center gap-3">
            <StatusBadge status={student?.academics?.verificationStatus || 'Pending'} />
            <Button type="submit" variant="primary" size="sm" loading={saving}>
              Save Academic Details
            </Button>
          </div>
        }
      />

      <Card>
        <CardHeader title="Secondary & Higher Secondary" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="10th Board"
            value={form.tenthBoard}
            onChange={(e) => setForm({ ...form, tenthBoard: e.target.value })}
            error={errors.tenthBoard}
            required
          />
          <InputField
            label="10th Percentage (%)"
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={form.tenthPercentage}
            onChange={(e) => setForm({ ...form, tenthPercentage: e.target.value })}
            error={errors.tenthPercentage}
            required
          />
          <InputField
            label="12th Board"
            value={form.twelfthBoard}
            onChange={(e) => setForm({ ...form, twelfthBoard: e.target.value })}
            error={errors.twelfthBoard}
            required
          />
          <InputField
            label="12th Percentage (%)"
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={form.twelfthPercentage}
            onChange={(e) => setForm({ ...form, twelfthPercentage: e.target.value })}
            error={errors.twelfthPercentage}
            required
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Undergraduate Standing" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InputField
            label="Current CGPA (0–10)"
            type="number"
            step="0.01"
            min="0"
            max="10"
            value={form.cgpa}
            onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
            error={errors.cgpa}
            required
          />
          <InputField
            label="Active Backlogs"
            type="number"
            min="0"
            step="1"
            value={form.activeBacklogs}
            onChange={(e) => setForm({ ...form, activeBacklogs: e.target.value })}
            error={errors.activeBacklogs}
            required
          />
          <InputField
            label="Cleared Backlogs"
            type="number"
            min="0"
            step="1"
            value={form.clearedBacklogs}
            onChange={(e) => setForm({ ...form, clearedBacklogs: e.target.value })}
            error={errors.clearedBacklogs}
            required
          />
          <InputField
            label="Graduation Year"
            type="number"
            value={form.graduationYear}
            onChange={(e) => setForm({ ...form, graduationYear: Number(e.target.value) })}
            required
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Semester-wise SGPA" subtitle="Enter SGPA values between 0.00 and 10.00" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {form.semesterSgpa.map((sem, idx) => (
            <InputField
              key={sem.semester}
              label={`Semester ${sem.semester}`}
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={sem.sgpa}
              onChange={(e) => handleSgpaChange(idx, e.target.value)}
              error={errors[`sgpa_${idx}`]}
            />
          ))}
        </div>
      </Card>
    </form>
  );
}
