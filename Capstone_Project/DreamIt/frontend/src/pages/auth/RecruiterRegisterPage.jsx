import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { validateRecruiterRegistration } from '../../utils/validation';

export function RecruiterRegisterPage() {
  const { registerRecruiter } = useAuth();
  const { refreshData } = useAppData();

  const [form, setForm] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    designation: '',
    website: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateRecruiterRegistration(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await registerRecruiter(form);
      await refreshData();
      setSubmitted(true);
      toast.success('Recruiter registration submitted for admin approval.');
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit registration.');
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
          {submitted ? (
            <div className="py-6 text-center">
              <span className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#F0FDF4] text-[#16A34A]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h1 className="text-[20px] font-semibold text-[#0F172A]">
                Registration pending approval
              </h1>
              <p className="mt-2 text-[14px] text-[#64748B] max-w-md mx-auto">
                Your recruiter account for <span className="font-medium text-[#0F172A]">{form.companyName}</span> has
                been submitted. Sign in as Placement Officer (<span className="font-mono text-[12px]">admin@dreamit.com</span>)
                to review and approve this account.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <Link to="/login">
                  <Button variant="primary">Go to Sign In</Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A]">
                Recruiter Registration
              </h1>
              <p className="mt-1 text-[13px] text-[#64748B]">
                New recruiter accounts remain pending until verified by the Placement Officer.
              </p>

              {submitError && (
                <div role="alert" className="mt-4 rounded-[6px] border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[13px] text-[#B91C1C]">
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
                <InputField
                  label="Recruiter name"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  error={errors.name}
                  required
                />
                <InputField
                  label="Company name"
                  value={form.companyName}
                  onChange={(e) => setField('companyName', e.target.value)}
                  error={errors.companyName}
                  required
                />
                <InputField
                  label="Official email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  error={errors.email}
                  required
                />
                <InputField
                  label="Phone number"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                  error={errors.phone}
                  required
                />
                <InputField
                  label="Designation"
                  placeholder="University Recruiter"
                  value={form.designation}
                  onChange={(e) => setField('designation', e.target.value)}
                  error={errors.designation}
                  required
                />
                <InputField
                  label="Company website"
                  type="url"
                  placeholder="https://company.com"
                  value={form.website}
                  onChange={(e) => setField('website', e.target.value)}
                  error={errors.website}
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
                <div className="sm:col-span-2 pt-1">
                  <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
                    Submit Recruiter Registration
                  </Button>
                </div>
              </form>

              <p className="mt-4 text-center text-[13px] text-[#64748B]">
                Already approved?{' '}
                <Link to="/login" className="font-medium text-[#2563EB] hover:underline">Sign In</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
