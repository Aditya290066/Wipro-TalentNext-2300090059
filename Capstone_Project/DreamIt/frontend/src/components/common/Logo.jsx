import React from 'react';
import { GraduationCap } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from '../../utils/constants';

export function Logo({ compact = false, showTagline = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#2563EB] text-white">
        <GraduationCap className="h-4.5 w-4.5" strokeWidth={1.9} aria-hidden="true" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-semibold tracking-tight text-[#0F172A]">
            {APP_NAME}
          </span>
          {showTagline && (
            <span className="text-[11px] font-normal text-[#64748B]">{APP_TAGLINE}</span>
          )}
        </span>
      )}
    </span>
  );
}
