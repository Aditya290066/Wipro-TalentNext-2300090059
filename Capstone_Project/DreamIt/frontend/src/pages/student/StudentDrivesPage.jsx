import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, MapPin, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Pagination } from '../../components/common/Pagination';
import { DataTable } from '../../components/tables/DataTable';
import { SearchBar, SelectField } from '../../components/forms/FormField';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { canApplyToDrive } from '../../utils/eligibility';
import { EMPLOYMENT_TYPES } from '../../utils/constants';
import { formatDate, formatPackage } from '../../utils/formatters';

export function StudentDrivesPage() {
  const { user } = useAuth();
  const { students, drives, applications, applyToDrive } = useAppData();
  const [searchParams] = useSearchParams();

  const student = useMemo(
    () => students.find((s) => s.id === (user?.studentId || user?.id)),
    [students, user]
  );

  const [view, setView] = useState('cards');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [eligibilityFilter, setEligibilityFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [packageFilter, setPackageFilter] = useState('All');
  const [sortBy, setSortBy] = useState('deadline');
  const [page, setPage] = useState(1);
  const [applyingId, setApplyingId] = useState(null);

  const locations = useMemo(
    () => ['All', ...new Set(drives.map((d) => d.location).filter(Boolean))],
    [drives]
  );

  const enrichedDrives = useMemo(() => {
    return drives.map((drive) => {
      const check = canApplyToDrive({ student, drive, existingApplications: applications });
      const app = applications.find(
        (a) => a.studentId === student?.id && a.driveId === drive.id && a.status !== 'Withdrawn'
      );
      return {
        ...drive,
        eligibilityResult: check.eligibility,
        canApply: check.allowed,
        blockReasons: check.reasons,
        alreadyApplied: Boolean(app),
        applicationStatus: app?.status || null,
      };
    });
  }, [drives, student, applications]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = enrichedDrives.filter((d) => {
      if (
        q &&
        !d.companyName.toLowerCase().includes(q) &&
        !d.title.toLowerCase().includes(q) &&
        !d.location.toLowerCase().includes(q) &&
        !(d.requiredSkills || []).some((s) => s.toLowerCase().includes(q))
      ) {
        return false;
      }
      if (eligibilityFilter === 'Eligible' && !d.eligibilityResult.eligible) return false;
      if (eligibilityFilter === 'Not Eligible' && d.eligibilityResult.eligible) return false;
      if (typeFilter !== 'All' && d.employmentType !== typeFilter) return false;
      if (locationFilter !== 'All' && d.location !== locationFilter) return false;
      if (packageFilter === '10+' && d.ctcLpa < 10) return false;
      if (packageFilter === '15+' && d.ctcLpa < 15) return false;
      if (packageFilter === '20+' && d.ctcLpa < 20) return false;
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'package') return b.ctcLpa - a.ctcLpa;
      if (sortBy === 'company') return a.companyName.localeCompare(b.companyName);
      return a.applicationDeadline.localeCompare(b.applicationDeadline);
    });
  }, [enrichedDrives, search, eligibilityFilter, typeFilter, locationFilter, packageFilter, sortBy]);

  const pageSize = view === 'cards' ? 6 : 10;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleApply = async (drive) => {
    setApplyingId(drive.id);
    try {
      await applyToDrive(student.id, drive.id);
      toast.success(`Application submitted to ${drive.companyName} — ${drive.title}.`);
    } catch (err) {
      toast.error(err.message || 'Unable to apply to this drive.');
    } finally {
      setApplyingId(null);
    }
  };

  const columns = [
    {
      key: 'companyName',
      label: 'Company',
      render: (d) => (
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#F1F5F9] text-[11px] font-semibold text-[#0F172A]">
            {d.companyInitials}
          </span>
          <div>
            <p className="font-medium text-[#0F172A]">{d.companyName}</p>
            <p className="text-[12px] text-[#64748B]">{d.title}</p>
          </div>
        </div>
      ),
    },
    { key: 'ctcLpa', label: 'Package', render: (d) => <span className="font-medium">{formatPackage(d.ctcLpa)}</span> },
    { key: 'location', label: 'Location' },
    { key: 'minCgpa', label: 'Cutoff', render: (d) => `CGPA ${d.eligibility.minCgpa.toFixed(1)}` },
    { key: 'deadline', label: 'Deadline', render: (d) => formatDate(d.applicationDeadline) },
    {
      key: 'eligibility',
      label: 'Eligibility',
      render: (d) => (
        <StatusBadge status={d.eligibilityResult.eligible ? 'Eligible' : 'Not Eligible'} showDot={false} />
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (d) => (
        <div className="flex justify-end gap-1.5">
          <Link to={`/student/drives/${d.id}`}>
            <Button variant="secondary" size="xs">View</Button>
          </Link>
          {d.alreadyApplied ? (
            <StatusBadge status={d.applicationStatus} showDot={false} />
          ) : (
            <Button
              variant="primary"
              size="xs"
              disabled={!d.canApply}
              loading={applyingId === d.id}
              onClick={() => handleApply(d)}
            >
              Apply
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Placement Drives"
        description={`Showing opportunities checked against your profile (CGPA ${student?.academics?.cgpa?.toFixed(2) ?? '—'}, ${student?.department || '—'}, ${student?.academics?.activeBacklogs ?? 0} active backlogs).`}
        actions={
          <div className="inline-flex rounded-[6px] border border-[#E2E8F0] bg-white p-0.5">
            <button
              type="button"
              onClick={() => { setView('cards'); setPage(1); }}
              aria-label="Card view"
              className={`inline-flex h-7 w-8 items-center justify-center rounded-[4px] cursor-pointer ${
                view === 'cards' ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#64748B]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => { setView('table'); setPage(1); }}
              aria-label="Table view"
              className={`inline-flex h-7 w-8 items-center justify-center rounded-[4px] cursor-pointer ${
                view === 'table' ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#64748B]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        }
      />

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 gap-3 rounded-[8px] border border-[#E2E8F0] bg-white p-3.5 sm:grid-cols-2 lg:grid-cols-6">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1); }}
          placeholder="Search company, role, skill..."
          className="lg:col-span-2"
        />
        <SelectField
          aria-label="Filter by eligibility"
          options={['All', 'Eligible', 'Not Eligible']}
          value={eligibilityFilter}
          onChange={(e) => { setEligibilityFilter(e.target.value); setPage(1); }}
        />
        <SelectField
          aria-label="Filter by employment type"
          options={['All', ...EMPLOYMENT_TYPES]}
          value={typeFilter}
          onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
        />
        <SelectField
          aria-label="Filter by location"
          options={locations}
          value={locationFilter}
          onChange={(e) => { setLocationFilter(e.target.value); setPage(1); }}
        />
        <div className="flex gap-2">
          <SelectField
            aria-label="Filter by package"
            className="flex-1"
            options={[
              { value: 'All', label: 'Any LPA' },
              { value: '10+', label: '10+ LPA' },
              { value: '15+', label: '15+ LPA' },
              { value: '20+', label: '20+ LPA' },
            ]}
            value={packageFilter}
            onChange={(e) => { setPackageFilter(e.target.value); setPage(1); }}
          />
          <SelectField
            aria-label="Sort drives"
            className="flex-1"
            options={[
              { value: 'deadline', label: 'Deadline' },
              { value: 'package', label: 'Package' },
              { value: 'company', label: 'Company' },
            ]}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          />
        </div>
      </div>

      {view === 'cards' ? (
        paginated.length === 0 ? (
          <EmptyState
            title="No matching placement drives"
            description="Adjust your search keywords or filters to view more opportunities."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((d) => (
              <div
                key={d.id}
                className="flex flex-col rounded-[8px] border border-[#E2E8F0] bg-white p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] text-[12px] font-semibold text-[#0F172A]">
                      {d.companyInitials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#0F172A]">
                        {d.companyName}
                      </p>
                      <p className="text-[12px] text-[#64748B]">{d.employmentType}</p>
                    </div>
                  </div>
                  <StatusBadge
                    status={d.eligibilityResult.eligible ? 'Eligible' : 'Not Eligible'}
                    showDot={false}
                  />
                </div>

                <h2 className="mt-3 text-[15px] font-semibold text-[#0F172A] leading-snug">
                  {d.title}
                </h2>
                <p className="mt-1 text-[13px] text-[#64748B] line-clamp-2 flex-1">
                  {d.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(d.requiredSkills || []).slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="rounded-[4px] bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E2E8F0] pt-3 text-[12px] text-[#64748B]">
                  <span className="font-semibold text-[#0F172A]">{formatPackage(d.ctcLpa)}</span>
                  <span className="flex items-center gap-1 justify-end">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {d.location}
                  </span>
                  <span>Min CGPA {d.eligibility.minCgpa.toFixed(1)}</span>
                  <span className="flex items-center gap-1 justify-end">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {formatDate(d.applicationDeadline)}
                  </span>
                </div>

                {!d.eligibilityResult.eligible && d.eligibilityResult.reasons[0] && (
                  <p className="mt-2.5 rounded-[6px] border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1.5 text-[11px] text-[#B91C1C]">
                    {d.eligibilityResult.reasons[0]}
                  </p>
                )}

                <div className="mt-4 flex items-center gap-2">
                  <Link to={`/student/drives/${d.id}`} className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full">
                      View Details
                    </Button>
                  </Link>
                  {d.alreadyApplied ? (
                    <div className="flex-1 flex justify-center">
                      <StatusBadge status={d.applicationStatus} />
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      disabled={!d.canApply}
                      loading={applyingId === d.id}
                      onClick={() => handleApply(d)}
                    >
                      Apply
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <DataTable
          caption="Placement drives list"
          columns={columns}
          rows={paginated}
        />
      )}

      <Pagination
        currentPage={page}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={setPage}
      />
    </div>
  );
}
