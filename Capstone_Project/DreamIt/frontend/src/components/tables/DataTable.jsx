import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { EmptyState } from '../common/EmptyState';

export function DataTable({
  caption,
  columns,
  rows,
  rowKey = (row) => row.id,
  sortBy,
  sortDir,
  onSort,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search or filter criteria.',
  emptyAction,
}) {
  if (!rows || rows.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={caption || 'Data table'}
      className="table-scroll rounded-[8px] border border-[#E2E8F0] bg-white"
    >
      <table className="w-full min-w-[640px] border-collapse text-left">
        {caption && <caption className="visually-hidden">{caption}</caption>}
        <thead>
          <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
            {columns.map((col) => {
              const isSorted = sortBy && sortBy === col.key;
              return (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-4 py-2.5 text-[12px] font-medium uppercase tracking-wide text-[#64748B] whitespace-nowrap ${
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                  } ${col.className || ''}`}
                >
                  {col.sortable && onSort ? (
                    <button
                      type="button"
                      onClick={() => onSort(col.key)}
                      className="inline-flex items-center gap-1 uppercase hover:text-[#0F172A] cursor-pointer"
                    >
                      <span>{col.label}</span>
                      {isSorted ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                        ) : (
                          <ArrowDown className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 text-[#94A3B8]" aria-hidden="true" />
                      )}
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {rows.map((row) => (
            <tr key={rowKey(row)} className="hover:bg-[#F8FAFC]/80 transition-colors">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-[13px] text-[#0F172A] align-middle ${
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                  } ${col.cellClassName || ''}`}
                >
                  {col.render ? col.render(row) : row[col.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
