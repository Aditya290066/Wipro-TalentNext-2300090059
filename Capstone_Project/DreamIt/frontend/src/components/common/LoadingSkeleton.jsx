import React from 'react';

export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-[6px] bg-[#E2E8F0]/70 ${className}`} />;
}

export function PageSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading page content">
      <div className="space-y-2">
        <Skeleton className="h-7 w-64" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-[8px] border border-[#E2E8F0] bg-white p-4 space-y-3">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-7 w-16" />
            <Skeleton className="h-3 w-32" />
          </div>
        ))}
      </div>
      <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 space-y-3">
        <Skeleton className="h-5 w-48" />
        {[1, 2, 3, 4, 5].map((r) => (
          <Skeleton key={r} className="h-10 w-full" />
        ))}
      </div>
    </div>
  );
}
