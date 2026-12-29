import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  FileText,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { Card, CardHeader } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import {
  DepartmentPlacementChart,
  MonthlyTrendsChart,
  StatusDistributionChart,
} from '../../components/charts/PlacementCharts';
import { useAppData } from '../../context/AppDataContext';
import { computePlacementAnalytics } from '../../utils/analytics';
import { formatDate, formatPackage } from '../../utils/formatters';

export function AdminDashboard() {
  const { students, companies, recruiters, drives, applications, selectionResults, interviews } =
    useAppData();

  const analytics = useMemo(
    () =>
      computePlacementAnalytics({
        students,
        companies,
        drives,
        applications,
        selectionResults,
        interviews,
      }),
    [students, companies, drives, applications, selectionResults, interviews]
  );

  const pendingRecruiters = useMemo(
    () => recruiters.filter((r) => r.approvalStatus === 'Pending'),
    [recruiters]
  );

  const o = analytics.overview;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Placement Officer Dashboard"
        description="Live university placement overview across students, companies, drives, and offers."
      />

      {/* Primary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Registered Students" value={o.totalStudents} helper={`${o.verifiedStudents} verified`} icon={Users} />
        <StatCard label="Companies" value={o.totalCompanies} helper={`${o.participatingCompanies} active in drives`} icon={Building2} />
        <StatCard label="Active Drives" value={o.activeDrives} helper={`${o.totalDrives} total drives`} icon={Briefcase} />
        <StatCard label="Applications" value={o.totalApplications} helper={`${o.upcomingInterviews} upcoming interviews`} icon={FileText} />
        <StatCard label="Students Placed" value={o.placedStudents} helper={`${o.placementPercentage}% unique rate`} icon={Award} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Highest Package" value={formatPackage(o.highestPackage)} helper="Top offered CTC (sample)" icon={TrendingUp} />
        <StatCard label="Average Package" value={formatPackage(o.averagePackage)} helper={`Median ${formatPackage(o.medianPackage)}`} icon={TrendingUp} />
        <StatCard label="Pending Recruiters" value={pendingRecruiters.length} helper="Awaiting approval" icon={UserCheck} />
        <StatCard label="Upcoming Interviews" value={o.upcomingInterviews} helper="Scheduled rounds" icon={Calendar} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Department-wise Placements" subtitle="Unique placed vs unplaced students" />
          <DepartmentPlacementChart data={analytics.departmentStats} />
        </Card>
        <Card>
          <CardHeader title="Monthly Placement Trends" subtitle="Applications and selections over time" />
          <MonthlyTrendsChart data={analytics.monthlyTrends} />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader title="Application Status Distribution" />
          <StatusDistributionChart data={analytics.applicationStatusDistribution} />
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Placement Drives"
            action={
              <Link to="/admin/drives" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                Manage drives
              </Link>
            }
          />
          <DataTable
            caption="Recent placement drives"
            rows={drives.slice(0, 5)}
            columns={[
              { key: 'companyName', label: 'Company', render: (d) => <span className="font-medium">{d.companyName}</span> },
              { key: 'title', label: 'Role' },
              { key: 'ctcLpa', label: 'Package', render: (d) => formatPackage(d.ctcLpa) },
              { key: 'deadline', label: 'Deadline', render: (d) => formatDate(d.applicationDeadline) },
              { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
            ]}
          />
        </Card>
      </div>

      {/* Student Management Snapshot & Pending Approvals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Student Management Overview"
            action={
              <Link to="/admin/students" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                View all students
              </Link>
            }
          />
          <DataTable
            caption="Recent students"
            rows={students.slice(0, 6)}
            columns={[
              { key: 'fullName', label: 'Student', render: (s) => (<div><p className="font-medium">{s.fullName}</p><p className="text-[12px] text-[#64748B]">{s.studentId}</p></div>) },
              { key: 'department', label: 'Dept' },
              { key: 'cgpa', label: 'CGPA', render: (s) => <span className="tabular-nums font-medium">{s.academics.cgpa.toFixed(2)}</span> },
              { key: 'verified', label: 'Verification', render: (s) => <StatusBadge status={s.academics.verificationStatus} /> },
              { key: 'placementStatus', label: 'Placement', render: (s) => <StatusBadge status={s.placementStatus} /> },
            ]}
          />
        </Card>

        <Card>
          <CardHeader
            title="Pending Recruiter Approvals"
            action={
              <Link to="/admin/recruiters" className="text-[13px] font-medium text-[#2563EB] hover:underline">
                Review
              </Link>
            }
          />
          {pendingRecruiters.length === 0 ? (
            <p className="text-[13px] text-[#64748B]">No pending recruiter registrations.</p>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {pendingRecruiters.map((r) => (
                <li key={r.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-semibold text-[#0F172A]">{r.name}</p>
                      <p className="text-[12px] text-[#64748B]">{r.companyName} · {r.designation}</p>
                    </div>
                    <StatusBadge status="Pending" showDot={false} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
