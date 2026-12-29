import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

export function ErrorState({
  title = 'Unable to load data',
  message = 'Something went wrong while retrieving this information.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-6 py-8 text-center"
    >
      <span className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-white border border-[#FECACA] text-[#DC2626]">
        <AlertCircle className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <h3 className="text-[15px] font-semibold text-[#0F172A]">{title}</h3>
      <p className="mt-1 max-w-md text-[13px] text-[#64748B]">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
