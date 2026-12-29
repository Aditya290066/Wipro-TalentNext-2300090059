import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';
import { Button } from '../../components/common/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
      <div className="w-full max-w-md rounded-[8px] border border-[#E2E8F0] bg-white p-8 text-center">
        <span className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#F1F5F9] text-[#64748B]">
          <FileQuestion className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-[12px] font-semibold text-[#64748B] tabular-nums">404</p>
        <h1 className="mt-1 text-[20px] font-semibold text-[#0F172A]">Page not found</h1>
        <p className="mt-1.5 text-[14px] text-[#64748B]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link to="/">
            <Button variant="primary">Back to Home</Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary">Sign In</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
