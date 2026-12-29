import React from 'react';

export function Card({ children, className = '', padding = 'p-5', ...props }) {
  return (
    <div
      className={`rounded-[8px] border border-[#E2E8F0] bg-white ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={`flex flex-wrap items-start justify-between gap-3 mb-4 ${className}`}>
      <div>
        <h2 className="text-[16px] font-semibold text-[#0F172A] leading-snug">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[12px] text-[#64748B]">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
