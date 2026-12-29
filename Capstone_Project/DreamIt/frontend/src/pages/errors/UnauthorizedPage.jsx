import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

export function UnauthorizedPage() {
  const { user } = useAuth();
  const home = user ? `/${user.role}` : '/login';

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
      <div className="w-full max-w-md rounded-[8px] border border-[#E2E8F0] bg-white p-8 text-center">
        <span className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#FEF2F2] text-[#DC2626]">
          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="text-[20px] font-semibold text-[#0F172A]">Unauthorized access</h1>
        <p className="mt-1.5 text-[14px] text-[#64748B]">
          Your current role does not have permission to view this page.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link to={home}>
            <Button variant="primary">Return to portal</Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary">Switch account</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
