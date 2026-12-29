import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, Calendar, CheckCircle2, UserCheck, Users } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { Card, CardHeader } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import { SimpleBarChart } from '../../components/charts/PlacementCharts';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { evaluateEligibility } from '../../utils/eligibility';
import { formatDate, formatPackage } from '../../utils/formatters';

export function RecruiterDashboard() {
  const { user } = useAuth();
  const { students, drives, applications, interviews, selectionResults } = useAppData();

  const myDrives = useMemo(
    () => drives.filter((d) => d.companyId === user?.companyId),
    [drives, user]
  );
  const myApps = useMemo(
    () => applications.filter((a) => a.companyId === user?.companyId),
    [applications, user]
  );
  const myInterviews = useMemo(
    () =>
      interviews.filter(
        (i) => i.companyId === user?.companyId && ['Scheduled', 'Rescheduled'].includes(i.status)
      ),
    [interviews, user]
  );
  const mySelections = useMemo(
    () =>
      selectionResults.filter(
        (s) => s.companyId === user?.companyId && s.outcome === 'Selected' && s.published
      ),
    [selectionResults, user]
  );

  const eligibleApplicantsCount = useMemo(
    () =>
      myApps.filter((a) => {
        const s = students.find((st) => st.id === a.studentId);
        const d = myDrives.find((dr) => dr.id === a.driveId);
        return s && d && evaluateEligibility(s, d).eligible;
      }).length,
    [myApps, students, myDrives]
  );

  const shortlistedCount = myApps.filter((a) =>
    ['Shortlisted', 'Interview Scheduled', 'Selected'].includes(a.status)
  ).length;

  const progressData = [
    { stage: 'Applied', count: myApps.length },
    { stage: 'Eligible', count: eligibleApplicantsCount },
    { stage: 'Shortlisted', count: shortlistedCount },
    { stage: 'Interviews', count: myInterviews.length },
    { stage: 'Selected', count: mySelections.length },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${user?.companyName || 'Recruiter'} Dashboard`}
        description="Manage your active campus drives, applicant pipeline, interviews, and final selections."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <StatCard label="Active Drives" value={myDrives.filter((d) => d.status === 'Open').length} icon={Briefcase} />
        <StatCard label="Total Applicants" value={myApps.length} icon={Users} />
        <StatCard label="Eligible Applicants" value={eligibleApplicantsCount} icon={CheckCircle2} />
        <StatCard label="Shortlisted" value={shortlistedCount} icon={UserCheck} />
        <StatCard label="Upcoming Interviews" value={myInterviews.length} icon={Calendar} />
        <StatCard label="Selected" value={mySelections.length} icon={Award} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Candidate Selection Progress" subtitle="Pipeline funnel across your company drives" />
          <SimpleBarChart data={progressData} xKey="stage" yKey="count" barName="Candidates" color="#2563EB" />
        </Card>

        <Card>
          <CardHeader
            title="Active Placement Drives"
            action={
              <Link to="/recruiter/drives" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                Manage drives
              </Link>
            }
          />
          <DataTable
            caption="Company active placement drives"
            rows={myDrives}
            columns={[
              { key: 'title', label: 'Role', render: (d) => <span className="font-medium">{d.title}</span> },
              { key: 'ctcLpa', label: 'Package', render: (d) => formatPackage(d.ctcLpa) },
              { key: 'deadline', label: 'Deadline', render: (d) => formatDate(d.applicationDeadline) },
              { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
            ]}
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Recent Applicants"
            action={
              <Link to="/recruiter/applicants" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                View all
              </Link>
            }
          />
          <DataTable
            caption="Recent company applicants"
            rows={myApps.slice(0, 5)}
            columns={[
              { key: 'studentName', label: 'Candidate', render: (a) => (<div><p className="font-medium">{a.studentName}</p><p className="text-[12px] text-[#64748B]">{a.department} · {Number(a.cgpa).toFixed(2)} CGPA</p></div>) },
              { key: 'driveTitle', label: 'Role' },
              { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
            ]}
          />
        </Card>

        <Card>
          <CardHeader
            title="Upcoming Interviews"
            action={
              <Link to="/recruiter/interviews" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                View schedule
              </Link>
            }
          />
          {myInterviews.length === 0 ? (
            <p className="text-[13px] text-[#64748B]">No upcoming interviews scheduled.</p>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {myInterviews.map((iv) => (
                <li key={iv.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold text-[#0F172A]">{iv.studentName} — {iv.roundName}</p>
                    <p className="text-[12px] text-[#64748B]">{formatDate(iv.date)} at {iv.time} · {iv.mode}</p>
                  </div>
                  <StatusBadge status={iv.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
