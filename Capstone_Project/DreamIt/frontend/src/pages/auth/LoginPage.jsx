import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { validateLoginForm } from '../../utils/validation';
import { APP_TAGLINE } from '../../utils/constants';

const ROLE_HOME = {
  student: '/student',
  admin: '/admin',
  recruiter: '/recruiter',
};

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const user = await login({ email, password, remember });
      toast.success(`Welcome back, ${user.name}.`);
      const redirectTo = location.state?.from?.pathname;
      if (redirectTo && redirectTo.startsWith(ROLE_HOME[user.role])) {
        navigate(redirectTo, { replace: true });
      } else {
        navigate(ROLE_HOME[user.role] || '/', { replace: true });
      }
    } catch (err) {
      setAuthError(err.message || 'Unable to sign in. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="mb-6 flex flex-col items-center text-center">
          <Link to="/" className="mb-2">
            <Logo />
          </Link>
          <p className="text-[12px] text-[#64748B]">{APP_TAGLINE}</p>
        </div>

        <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
          <h1 className="text-[22px] font-semibold tracking-tight text-[#0F172A]">
            Welcome back
          </h1>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Sign in to access your DreamIT placement portal.
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-4 rounded-[6px] border border-[#FECACA] bg-[#FEF2F2] px-3 py-2.5 text-[13px] text-[#B91C1C]"
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <InputField
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@dreamit.com"
              error={errors.email}
              required
            />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="text-[13px] font-medium text-[#0F172A]">
                  Password<span className="ml-0.5 text-[#DC2626]" aria-hidden="true">*</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[12px] font-medium text-[#2563EB] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  aria-invalid={errors.password ? 'true' : undefined}
                  className={`w-full rounded-[6px] border bg-white px-3 py-2 pr-10 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 ${
                    errors.password ? 'border-[#DC2626]' : 'border-[#E2E8F0]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
              {errors.password && (
                <p role="alert" className="text-[12px] text-[#DC2626]">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-[13px] text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
                />
                Remember me
              </label>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
              Sign In
            </Button>
          </form>

          <p className="mt-4 text-center text-[13px] text-[#64748B]">
            New to DreamIT?{' '}
            <Link to="/register/student" className="font-medium text-[#2563EB] hover:underline">
              Register as Student
            </Link>{' '}
            or{' '}
            <Link to="/register/recruiter" className="font-medium text-[#2563EB] hover:underline">
              Recruiter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
