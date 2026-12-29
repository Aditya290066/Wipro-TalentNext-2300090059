import React, { useMemo, useState } from 'react';
import { Award, Building2, Download, TrendingUp, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { StatCard } from '../../components/common/StatCard';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { InputField, SelectField } from '../../components/forms/FormField';
import {
  DepartmentPlacementChart,
  EligibilityComparisonChart,
  MonthlyTrendsChart,
  SimpleBarChart,
  StatusDistributionChart,
} from '../../components/charts/PlacementCharts';
import { useAppData } from '../../context/AppDataContext';
import { computePlacementAnalytics } from '../../utils/analytics';
import { DEPARTMENTS } from '../../utils/constants';
import { exportToCsv, formatPackage } from '../../utils/formatters';

export function AdminAnalyticsPage() {
  const { students, companies, drives, applications, selectionResults, interviews } = useAppData();

  const [filters, setFilters] = useState({
    department: 'All',
    graduationYear: 'All',
    companyId: 'All',
    dateFrom: '',
    dateTo: '',
  });

  const analytics = useMemo(
    () =>
      computePlacementAnalytics({
        students,
        companies,
        drives,
        applications,
        selectionResults,
        interviews,
        filters,
      }),
    [students, companies, drives, applications, selectionResults, interviews, filters]
  );

  const o = analytics.overview;

  const handleExport = () => {
    exportToCsv(
      'dreamit-placement-analytics.csv',
      analytics.departmentStats.map((d) => ({
        Department: d.department,
        TotalStudents: d.total,
        UniquePlaced: d.placed,
        Unplaced: d.unplaced,
        PlacementPercentage: d.rate,
      }))
    );
    toast.success('Department analytics exported to CSV.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Placement Analytics"
        description="Placement percentage is calculated using unique placed students rather than total offers."
        actions={
          <Button variant="secondary" size="sm" onClick={handleExport}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </Button>
        }
      />

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-[8px] border border-[#E2E8F0] bg-white p-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <SelectField
          label="Department"
          options={['All', ...DEPARTMENTS]}
          value={filters.department}
          onChange={(e) => setFilters({ ...filters, department: e.target.value })}
        />
        <SelectField
          label="Graduation Year"
          options={['All', '2026']}
          value={filters.graduationYear}
          onChange={(e) => setFilters({ ...filters, graduationYear: e.target.value })}
        />
        <SelectField
          label="Company"
          options={[{ value: 'All', label: 'All Companies' }, ...companies.map((c) => ({ value: c.id, label: c.name }))]}
          value={filters.companyId}
          onChange={(e) => setFilters({ ...filters, companyId: e.target.value })}
        />
        <InputField
          label="From date"
          type="date"
          value={filters.dateFrom}
          onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
        />
        <InputField
          label="To date"
          type="date"
          value={filters.dateTo}
          onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
        />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Unique Placed Students" value={o.placedStudents} helper={`${o.unplacedStudents} unplaced of ${o.totalStudents}`} icon={Users} />
        <StatCard label="Placement Percentage" value={`${o.placementPercentage}%`} helper={`${o.totalOffers} total offers issued`} icon={Award} />
        <StatCard label="Highest Package" value={formatPackage(o.highestPackage)} helper={`Average ${formatPackage(o.averagePackage)}`} icon={TrendingUp} />
        <StatCard label="Median Package" value={formatPackage(o.medianPackage)} helper={`${o.participatingCompanies} companies participating`} icon={Building2} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Department-wise Placement Statistics" subtitle="Unique placed versus unplaced" />
          <DepartmentPlacementChart data={analytics.departmentStats} />
        </Card>
        <Card>
          <CardHeader title="Monthly Placement Trends" subtitle="Applications and final selections" />
          <MonthlyTrendsChart data={analytics.monthlyTrends} />
        </Card>
        <Card>
          <CardHeader title="Company-wise Selections" subtitle="Published offers by company" />
          <SimpleBarChart data={analytics.companyStats} xKey="company" yKey="selections" barName="Selections" color="#2563EB" />
        </Card>
        <Card>
          <CardHeader title="Package Distribution (LPA)" subtitle="Offer counts across compensation bands" />
          <SimpleBarChart data={analytics.packageBuckets} xKey="range" yKey="count" barName="Offers" color="#64748B" />
        </Card>
        <Card>
          <CardHeader title="Eligible vs Ineligible Students" subtitle="Evaluated at 7.0 CGPA, 0 active backlogs baseline" />
          <EligibilityComparisonChart data={analytics.eligibilityDistribution} />
        </Card>
        <Card>
          <CardHeader title="Application Status Distribution" />
          <StatusDistributionChart data={analytics.applicationStatusDistribution} />
        </Card>
      </div>
    </div>
  );
}
