import React, { useMemo, useState } from 'react';
import { Calendar, ExternalLink, List } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Tabs } from '../../components/common/Tabs';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { formatDate } from '../../utils/formatters';

export function StudentInterviewsPage() {
  const { user } = useAuth();
  const { interviews } = useAppData();
  const [view, setView] = useState('list');
  const [tab, setTab] = useState('upcoming');

  const studentId = user?.studentId || user?.id;
  const mine = useMemo(
    () => interviews.filter((i) => i.studentId === studentId).sort((a, b) => a.date.localeCompare(b.date)),
    [interviews, studentId]
  );

  const filtered = useMemo(() => {
    if (tab === 'upcoming') return mine.filter((i) => ['Scheduled', 'Rescheduled'].includes(i.status));
    if (tab === 'completed') return mine.filter((i) => ['Completed', 'Cancelled'].includes(i.status));
    return mine;
  }, [mine, tab]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Interviews"
        description="Review upcoming and completed interview schedules, venues, and instructions."
        actions={
          <div className="inline-flex rounded-[6px] border border-[#E2E8F0] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
                view === 'list' ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#64748B]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              List
            </button>
            <button
              type="button"
              onClick={() => setView('calendar')}
              className={`inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
                view === 'calendar' ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#64748B]'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Calendar
            </button>
          </div>
        }
      />

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: 'upcoming', label: 'Upcoming', count: mine.filter((i) => ['Scheduled', 'Rescheduled'].includes(i.status)).length },
          { id: 'completed', label: 'Completed / Cancelled', count: mine.filter((i) => ['Completed', 'Cancelled'].includes(i.status)).length },
          { id: 'all', label: 'All', count: mine.length },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No interviews in this view"
          description="Scheduled interview invitations will appear here automatically."
        />
      ) : view === 'list' ? (
        <div className="space-y-3">
          {filtered.map((iv) => (
            <Card key={iv.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-semibold text-[#0F172A]">
                    {iv.companyName} — {iv.roundName}
                  </h2>
                  <p className="text-[13px] text-[#64748B]">
                    {iv.driveTitle} · {iv.interviewType}
                  </p>
                </div>
                <StatusBadge status={iv.status} />
              </div>
              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4 text-[13px]">
                <div>
                  <dt className="text-[#64748B] text-[12px]">Date & Time</dt>
                  <dd className="font-medium text-[#0F172A]">
                    {formatDate(iv.date)} · {iv.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B] text-[12px]">Mode</dt>
                  <dd className="font-medium text-[#0F172A]">{iv.mode}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[#64748B] text-[12px]">{iv.mode === 'Online' ? 'Meeting Link' : 'Venue'}</dt>
                  <dd className="font-medium text-[#0F172A]">
                    {iv.mode === 'Online' && iv.meetingLink ? (
                      <a
                        href={iv.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#2563EB] hover:underline"
                      >
                        {iv.meetingLink}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      iv.venue || '—'
                    )}
                  </dd>
                </div>
              </dl>
              {iv.instructions && (
                <p className="mt-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-[12px] text-[#475569]">
                  <span className="font-medium text-[#0F172A]">Instructions:</span> {iv.instructions}
                </p>
              )}
              {iv.feedback && (
                <p className="mt-2 text-[12px] text-[#475569]">
                  <span className="font-medium text-[#0F172A]">Feedback:</span> {iv.feedback}
                </p>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((iv) => (
            <div key={iv.id} className="rounded-[8px] border border-[#E2E8F0] bg-white p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="rounded-[4px] bg-[#EFF6FF] px-2 py-0.5 text-[12px] font-semibold text-[#2563EB]">
                  {formatDate(iv.date)}
                </span>
                <StatusBadge status={iv.status} showDot={false} />
              </div>
              <p className="text-[14px] font-semibold text-[#0F172A]">{iv.companyName}</p>
              <p className="text-[12px] text-[#64748B]">{iv.roundName}</p>
              <p className="mt-2 text-[12px] text-[#475569]">
                {iv.time} · {iv.mode} {iv.venue ? `· ${iv.venue}` : ''}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
