import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[#2563EB] text-white border border-[#2563EB] hover:bg-[#1D4ED8] hover:border-[#1D4ED8] disabled:opacity-50',
  secondary:
    'bg-white text-[#0F172A] border border-[#E2E8F0] hover:bg-[#F8FAFC] disabled:opacity-50',
  ghost:
    'bg-transparent text-[#64748B] border border-transparent hover:bg-[#F1F5F9] hover:text-[#0F172A] disabled:opacity-50',
  danger:
    'bg-[#DC2626] text-white border border-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50',
  dangerOutline:
    'bg-white text-[#DC2626] border border-[#FECACA] hover:bg-[#FEF2F2] disabled:opacity-50',
  success:
    'bg-[#16A34A] text-white border border-[#16A34A] hover:bg-[#15803D] disabled:opacity-50',
};

const SIZE_CLASSES = {
  xs: 'h-7 px-2.5 text-[12px] gap-1.5',
  sm: 'h-8 px-3 text-[13px] gap-1.5',
  md: 'h-9 px-3.5 text-[14px] gap-2',
  lg: 'h-10 px-4 text-[14px] gap-2',
  icon: 'h-8 w-8 p-0',
};

export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center rounded-[6px] font-medium transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.secondary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
}
