import React from 'react';
import { Check, X, Minus } from 'lucide-react';
import { APPLICATION_TIMELINE_ORDER } from '../../utils/constants';
import { formatDate } from '../../utils/formatters';

export function ApplicationTimeline({ status, history = [] }) {
  const isRejected = status === 'Rejected';
  const isWithdrawn = status === 'Withdrawn';
  const activeIdx = APPLICATION_TIMELINE_ORDER.indexOf(status);

  const historyMap = {};
  for (const h of history) {
    historyMap[h.status] = h;
  }

  return (
    <div className="space-y-4">
      <ol className="relative space-y-3 border-l border-[#E2E8F0] pl-5 ml-2">
        {APPLICATION_TIMELINE_ORDER.map((stage, idx) => {
          const histEntry = historyMap[stage];
          const completed =
            !isWithdrawn && !isRejected
              ? activeIdx >= idx
              : Boolean(histEntry);
          const isCurrent = status === stage;

          return (
            <li key={stage} className="relative">
              <span
                className={`absolute -left-[29px] top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border ${
                  completed
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#94A3B8]'
                }`}
              >
                {completed ? (
                  <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                )}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className={`text-[13px] ${
                    isCurrent
                      ? 'font-semibold text-[#2563EB]'
                      : completed
                        ? 'font-medium text-[#0F172A]'
                        : 'text-[#64748B]'
                  }`}
                >
                  {stage}
                </span>
                {histEntry?.date && (
                  <span className="text-[12px] text-[#64748B]">{formatDate(histEntry.date)}</span>
                )}
              </div>
              {histEntry?.note && (
                <p className="mt-0.5 text-[12px] text-[#64748B]">{histEntry.note}</p>
              )}
            </li>
          );
        })}

        {(isRejected || isWithdrawn) && (
          <li className="relative">
            <span
              className={`absolute -left-[29px] top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border ${
                isRejected
                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                  : 'border-[#64748B] bg-[#64748B] text-white'
              }`}
            >
              {isRejected ? (
                <X className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              ) : (
                <Minus className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              )}
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span
                className={`text-[13px] font-semibold ${
                  isRejected ? 'text-[#DC2626]' : 'text-[#475569]'
                }`}
              >
                {status}
              </span>
              {historyMap[status]?.date && (
                <span className="text-[12px] text-[#64748B]">
                  {formatDate(historyMap[status].date)}
                </span>
              )}
            </div>
            {historyMap[status]?.note && (
              <p className="mt-0.5 text-[12px] text-[#64748B]">{historyMap[status].note}</p>
            )}
          </li>
        )}
      </ol>
    </div>
  );
}
