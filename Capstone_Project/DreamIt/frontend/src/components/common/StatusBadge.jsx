import React from 'react';
import { STATUS_TONES } from '../../utils/constants';

const TONE_STYLES = {
  success: 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]',
  warning: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  error: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
  info: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  neutral: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]',
};

const DOT_STYLES = {
  success: 'bg-[#16A34A]',
  warning: 'bg-[#D97706]',
  error: 'bg-[#DC2626]',
  info: 'bg-[#2563EB]',
  neutral: 'bg-[#64748B]',
};

export function StatusBadge({ status, tone, showDot = true, className = '' }) {
  const resolvedTone = tone || STATUS_TONES[status] || 'neutral';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 text-[12px] font-medium whitespace-nowrap ${TONE_STYLES[resolvedTone] || TONE_STYLES.neutral} ${className}`}
    >
      {showDot && (
        <span
          className={`h-1.5 w-1.5 rounded-full shrink-0 ${DOT_STYLES[resolvedTone] || DOT_STYLES.neutral}`}
          aria-hidden="true"
        />
      )}
      {status}
    </span>
  );
}
