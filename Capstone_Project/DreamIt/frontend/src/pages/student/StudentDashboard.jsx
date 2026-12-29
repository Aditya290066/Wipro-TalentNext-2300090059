import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  FileText,
  GraduationCap,
  UserCheck,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { Card, CardHeader } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { DataTable } from '../../components/tables/DataTable';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { evaluateEligibility } from '../../utils/eligibility';
import { calculateProfileCompletion } from '../../utils/analytics';
import { formatDate, formatPackage, formatRelativeTime } from '../../utils/formatters';

export function StudentDashboard() {
  const { user } = useAuth();
  const { students, drives, applications, interviews, notifications } = useAppData();

  const student = useMemo(
    () => students.find((s) => s.id === (user?.studentId || user?.id)),
    [students, user]
  );

  const profileCompletion = useMemo(() => calculateProfileCompletion(student), [student]);

  const myApps = useMemo(
    () => applications.filter((a) => a.studentId === student?.id),
    [applications, student]
  );

  const eligibleDrives = useMemo(() => {
    if (!student) return [];
    return drives.filter((d) => d.status === 'Open' && evaluateEligibility(student, d).eligible);
  }, [drives, student]);

  const upcomingInterviews = useMemo(
    () =>
      interviews
        .filter((i) => i.studentId === student?.id && ['Scheduled', 'Rescheduled'].includes(i.status))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [interviews, student]
  );

  const myNotifications = useMemo(
    () =>
      notifications
        .filter((n) => n.recipientRole === 'student' && n.recipientId === student?.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4),
    [notifications, student]
  );

  const upcomingDeadlines = useMemo(
    () =>
      drives
        .filter((d) => d.status === 'Open')
        .sort((a, b) => a.applicationDeadline.localeCompare(b.applicationDeadline))
        .slice(0, 4),
    [drives]
  );

  const appColumns = [
    {
      key: 'companyName',
      label: 'Company',
      render: (row) => <span className="font-medium text-[#0F172A]">{row.companyName}</span>,
    },
    { key: 'driveTitle', label: 'Role' },
    {
      key: 'appliedDate',
      label: 'Applied',
      render: (row) => <span className="text-[#64748B]">{formatDate(row.appliedDate)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${student?.fullName?.split(' ')[0] || user?.name?.split(' ')[0] || 'Student'}`}
        description={`${student?.department || ''} · Class of ${student?.graduationYear || 2026} · Academic verification: ${student?.academics?.verificationStatus || 'Pending'}`}
        actions={
          <Link to="/student/drives">
            <Button variant="primary" size="sm">
              Browse Placement Drives
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </Link>
        }
      />

      {/* Compact Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Current CGPA"
          value={student?.academics?.cgpa ? student.academics.cgpa.toFixed(2) : '—'}
          helper={`${student?.academics?.activeBacklogs ?? 0} active backlogs`}
          icon={GraduationCap}
        />
        <StatCard
          label="Profile Completion"
          value={`${profileCompletion}%`}
          helper="Update to improve readiness"
          icon={UserCheck}
        />
        <StatCard
          label="Eligible Drives"
          value={eligibleDrives.length}
          helper="Open drives matching cutoff"
          icon={Briefcase}
        />
        <StatCard
          label="Applications"
          value={myApps.length}
          helper="Submitted to date"
          icon={FileText}
        />
        <StatCard
          label="Upcoming Interviews"
          value={upcomingInterviews.length}
          helper="Scheduled rounds"
          icon={Calendar}
        />
        <StatCard
          label="Placement Status"
          value={student?.placementStatus || 'Unplaced'}
          helper={student?.academics?.verificationStatus || 'Pending'}
          icon={Award}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Applications */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Applications"
            subtitle="Track progress across your active campus applications"
            action={
              <Link to="/student/applications" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                View all
              </Link>
            }
          />
          <DataTable
            caption="Recent student applications"
            columns={appColumns}
            rows={myApps.slice(0, 5)}
            emptyTitle="No applications yet"
            emptyDescription="Browse eligible placement drives to submit your first application."
          />
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader
            title="Upcoming Deadlines"
            subtitle="Open drives closing soon"
            action={
              <Link to="/student/drives" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                All drives
              </Link>
            }
          />
          <ul className="divide-y divide-[#E2E8F0]">
            {upcomingDeadlines.map((d) => {
              const res = student ? evaluateEligibility(student, d) : { eligible: false };
              return (
                <li key={d.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/student/drives/${d.id}`}
                        className="text-[13px] font-semibold text-[#0F172A] hover:text-[#2563EB] truncate block"
                      >
                        {d.companyName}
                      </Link>
                      <p className="text-[12px] text-[#64748B] truncate">{d.title}</p>
                    </div>
                    <StatusBadge status={res.eligible ? 'Eligible' : 'Not Eligible'} showDot={false} />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[12px] text-[#64748B]">
                    <span>{formatPackage(d.ctcLpa)}</span>
                    <span>Due {formatDate(d.applicationDeadline)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {/* Bottom Row: Interviews + Notifications + Recommended */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Upcoming Interviews"
            subtitle="Prepare for your scheduled recruitment rounds"
            action={
              <Link to="/student/interviews" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                View schedule
              </Link>
            }
          />
          {upcomingInterviews.length === 0 ? (
            <p className="text-[13px] text-[#64748B]">No upcoming interviews scheduled at the moment.</p>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {upcomingInterviews.map((iv) => (
                <li key={iv.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#0F172A]">
                      {iv.companyName} — {iv.roundName}
                    </p>
                    <p className="text-[12px] text-[#64748B]">
                      {formatDate(iv.date)} at {iv.time} · {iv.mode}
                    </p>
                  </div>
                  <StatusBadge status={iv.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <CardHeader
            title="Recent Notifications"
            subtitle="Latest updates from the placement office and recruiters"
            action={
              <Link to="/student/notifications" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                View all
              </Link>
            }
          />
          {myNotifications.length === 0 ? (
            <p className="text-[13px] text-[#64748B]">No notifications yet.</p>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {myNotifications.map((n) => (
                <li key={n.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13px] font-medium text-[#0F172A]">{n.title}</p>
                    <span className="text-[11px] text-[#64748B] shrink-0">
                      {formatRelativeTime(n.createdAt)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#64748B]">{n.message}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Eligible / Recommended Drives */}
      <Card>
        <CardHeader
          title="Eligible Placement Drives"
          subtitle="Open opportunities matching your current academic profile"
          action={
            <Link to="/student/drives" className="text-[13px] font-medium text-[#2563EB] hover:underline">
              Explore all
            </Link>
          }
        />
        {eligibleDrives.length === 0 ? (
          <p className="text-[13px] text-[#64748B]">
            No currently open drives match all of your current academic criteria. View all drives to see specific eligibility requirements.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {eligibleDrives.slice(0, 3).map((d) => (
              <Link
                key={d.id}
                to={`/student/drives/${d.id}`}
                className="rounded-[8px] border border-[#E2E8F0] p-4 hover:border-[#2563EB]/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#F1F5F9] text-[12px] font-semibold text-[#0F172A]">
                    {d.companyInitials}
                  </span>
                  <StatusBadge status="Eligible" showDot={false} />
                </div>
                <h3 className="mt-3 text-[14px] font-semibold text-[#0F172A]">{d.title}</h3>
                <p className="text-[12px] text-[#64748B]">{d.companyName} · {d.location}</p>
                <div className="mt-3 flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#0F172A]">{formatPackage(d.ctcLpa)}</span>
                  <span className="text-[#64748B]">Min CGPA {d.eligibility.minCgpa.toFixed(1)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
