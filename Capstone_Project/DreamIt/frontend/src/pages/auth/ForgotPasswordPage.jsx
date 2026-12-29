import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/FormField';
import { isValidEmail } from '../../utils/validation';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="mb-6 flex justify-center">
          <Link to="/"><Logo /></Link>
        </div>
        <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
          {sent ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#16A34A]" aria-hidden="true" />
              <h1 className="mt-3 text-[18px] font-semibold text-[#0F172A]">
                Simulated reset request recorded
              </h1>
              <p className="mt-1.5 text-[13px] text-[#64748B]">
                In production, a reset link would be emailed to <span className="font-medium text-[#0F172A]">{email}</span>.
                Email delivery and secure token recovery require future Spring Boot backend integration.
              </p>
              <div className="mt-5 flex justify-center gap-2">
                <Link to="/reset-password">
                  <Button variant="primary" size="sm">Open Reset Form Preview</Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="sm">Back to Sign In</Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-[20px] font-semibold text-[#0F172A]">Forgot password</h1>
              <p className="mt-1 text-[13px] text-[#64748B]">
                Enter your registered email address. Note: real email delivery requires backend integration.
              </p>
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <InputField
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={error}
                  placeholder="name@dreamit.com"
                  required
                />
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Request Reset Link
                </Button>
              </form>
              <p className="mt-4 text-center text-[13px] text-[#64748B]">
                <Link to="/login" className="font-medium text-[#2563EB] hover:underline">
                  Return to Sign In
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
