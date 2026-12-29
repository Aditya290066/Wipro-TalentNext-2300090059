import React from 'react';

export function StatCard({ label, value, helper, icon: Icon, trend }) {
  return (
    <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-4 flex flex-col justify-between gap-2 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-[#64748B] truncate">{label}</span>
        {Icon && (
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]">
            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[22px] font-semibold tracking-tight text-[#0F172A] tabular-nums">
          {value}
        </span>
        {trend && (
          <span className="text-[12px] font-medium text-[#64748B] whitespace-nowrap">{trend}</span>
        )}
      </div>
      {helper && <p className="text-[12px] text-[#64748B] truncate">{helper}</p>}
    </div>
  );
}
