import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/FormField';

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setDone(true);
    toast.success('Password reset simulated (backend integration required for real recovery).');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="mb-6 flex justify-center">
          <Link to="/"><Logo /></Link>
        </div>
        <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
          <h1 className="text-[20px] font-semibold text-[#0F172A]">Reset password</h1>
          <p className="mt-1 text-[13px] text-[#64748B]">
            This interface demonstrates the password reset workflow. Real token verification requires Spring Boot backend integration.
          </p>
          {done ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-[6px] border border-[#BBF7D0] bg-[#F0FDF4] p-3 text-[13px] text-[#15803D]">
                Simulated password update completed. Use the public demo credentials to sign in.
              </div>
              <Link to="/login" className="block">
                <Button variant="primary" className="w-full">Go to Sign In</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <InputField
                label="New password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <InputField
                label="Confirm new password"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                error={error}
                required
              />
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Update Password (Simulated)
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
