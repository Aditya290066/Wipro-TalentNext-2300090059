import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { InputField, SelectField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { DEPARTMENTS, SPECIALIZATIONS } from '../../utils/constants';
import { validateStudentRegistration } from '../../utils/validation';

export function StudentRegisterPage() {
  const { registerStudent } = useAuth();
  const { refreshData } = useAppData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    studentId: '',
    email: '',
    phone: '',
    department: 'CSE',
    specialization: SPECIALIZATIONS[0],
    graduationYear: '2026',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateStudentRegistration(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await registerStudent(form);
      await refreshData();
      toast.success('Student account created successfully.');
      navigate('/student', { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="mb-6 flex justify-center">
          <Link to="/"><Logo /></Link>
        </div>

        <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
          <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A]">
            Student Registration
          </h1>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Create your DreamIT student profile to browse eligible placement drives.
          </p>

          {submitError && (
            <div role="alert" className="mt-4 rounded-[6px] border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[13px] text-[#B91C1C]">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
            <InputField
              label="Full name"
              value={form.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              error={errors.fullName}
              required
            />
            <InputField
              label="Student ID"
              placeholder="DIT2026CS045"
              value={form.studentId}
              onChange={(e) => setField('studentId', e.target.value)}
              error={errors.studentId}
              required
            />
            <InputField
              label="University email"
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              error={errors.email}
              required
            />
            <InputField
              label="Phone number"
              type="tel"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => setField('phone', e.target.value)}
              error={errors.phone}
              required
            />
            <SelectField
              label="Department"
              options={DEPARTMENTS}
              value={form.department}
              onChange={(e) => setField('department', e.target.value)}
              error={errors.department}
              required
            />
            <SelectField
              label="Specialization"
              options={SPECIALIZATIONS}
              value={form.specialization}
              onChange={(e) => setField('specialization', e.target.value)}
            />
            <SelectField
              label="Graduation year"
              options={['2025', '2026', '2027', '2028']}
              value={form.graduationYear}
              onChange={(e) => setField('graduationYear', e.target.value)}
              error={errors.graduationYear}
              className="sm:col-span-2"
              required
            />
            <InputField
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setField('password', e.target.value)}
              error={errors.password}
              required
            />
            <InputField
              label="Confirm password"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => setField('confirmPassword', e.target.value)}
              error={errors.confirmPassword}
              required
            />
            <div className="sm:col-span-2">
              <label className="inline-flex items-start gap-2 text-[13px] text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) => setField('acceptTerms', e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1]"
                />
                <span>
                  I confirm the academic and personal information submitted above is accurate.
                </span>
              </label>
              {errors.acceptTerms && (
                <p role="alert" className="mt-1 text-[12px] text-[#DC2626]">{errors.acceptTerms}</p>
              )}
            </div>

            <div className="sm:col-span-2 pt-1">
              <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
                Create Student Account
              </Button>
            </div>
          </form>

          <p className="mt-4 text-center text-[13px] text-[#64748B]">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#2563EB] hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
