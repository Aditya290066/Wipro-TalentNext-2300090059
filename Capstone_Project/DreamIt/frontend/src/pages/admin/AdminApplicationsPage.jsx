import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/tables/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { Modal } from '../../components/common/Modal';
import { ApplicationTimeline } from '../../components/common/ApplicationTimeline';
import { SearchBar, SelectField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { APPLICATION_STATUSES, DEPARTMENTS } from '../../utils/constants';
import { evaluateEligibility } from '../../utils/eligibility';
import { exportToCsv, formatDate } from '../../utils/formatters';

export function AdminApplicationsPage({ recruiterOnly = false }) {
  const { user } = useAuth();
  const { students, drives, applications, updateApplicationStatus } = useAppData();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [driveFilter, setDriveFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [viewing, setViewing] = useState(null);

  const scopedDrives = useMemo(
    () => (recruiterOnly ? drives.filter((d) => d.companyId === user?.companyId) : drives),
    [drives, recruiterOnly, user]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((a) => {
      if (recruiterOnly && a.companyId !== user?.companyId) return false;
      if (
        q &&
        !a.studentName.toLowerCase().includes(q) &&
        !a.studentRoll.toLowerCase().includes(q) &&
        !a.companyName.toLowerCase().includes(q) &&
        !a.driveTitle.toLowerCase().includes(q)
      ) return false;
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      if (deptFilter !== 'All' && a.department !== deptFilter) return false;
      if (driveFilter !== 'All' && a.driveId !== driveFilter) return false;
      return true;
    });
  }, [applications, recruiterOnly, user, search, statusFilter, deptFilter, driveFilter]);

  const pageSize = 10;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleStatusChange = async (app, nextStatus) => {
    try {
      await updateApplicationStatus(app.id, nextStatus, `Stage moved to ${nextStatus}.`);
      toast.success(`${app.studentName}'s application updated to ${nextStatus}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleExport = () => {
    exportToCsv(
      recruiterOnly ? 'dreamit-applicants.csv' : 'dreamit-applications.csv',
      filtered.map((a) => ({
        StudentID: a.studentRoll,
        StudentName: a.studentName,
        Department: a.department,
        CGPA: a.cgpa,
        Company: a.companyName,
        Role: a.driveTitle,
        AppliedDate: a.appliedDate,
        Status: a.status,
      }))
    );
    toast.success('Application list exported to CSV.');
  };

  const viewingStudent = viewing ? students.find((s) => s.id === viewing.studentId) : null;
  const viewingDrive = viewing ? drives.find((d) => d.id === viewing.driveId) : null;

  return (
    <div className="space-y-5">
      <PageHeader
        title={recruiterOnly ? 'Applicants' : 'Applications'}
        description={
          recruiterOnly
            ? `Review and advance candidates applying to ${user?.companyName || 'your company'}.`
            : 'Track and manage all student placement applications across recruiting companies.'
        }
        actions={
          <Button variant="secondary" size="sm" onClick={handleExport}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-3 rounded-[8px] border border-[#E2E8F0] bg-white p-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search student, ID, role..." />
        <SelectField aria-label="Filter status" options={['All', ...APPLICATION_STATUSES]} value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} />
        <SelectField aria-label="Filter department" options={['All', ...DEPARTMENTS]} value={deptFilter} onChange={(e) => { setDeptFilter(e.target.value); setPage(1); }} />
        <SelectField
          aria-label="Filter drive"
          options={[{ value: 'All', label: 'All Drives' }, ...scopedDrives.map((d) => ({ value: d.id, label: `${d.companyName} — ${d.title}` }))]}
          value={driveFilter}
          onChange={(e) => { setDriveFilter(e.target.value); setPage(1); }}
        />
      </div>

      <DataTable
        caption={recruiterOnly ? 'Recruiter applicants table' : 'All placement applications'}
        rows={paginated}
        columns={[
          {
            key: 'studentName',
            label: 'Student',
            render: (a) => (
              <div>
                <p className="font-medium text-[#0F172A]">{a.studentName}</p>
                <p className="text-[12px] text-[#64748B]">{a.studentRoll} · {a.department} · {Number(a.cgpa).toFixed(2)} CGPA</p>
              </div>
            ),
          },
          {
            key: 'driveTitle',
            label: recruiterOnly ? 'Role' : 'Company & Role',
            render: (a) => (
              <div>
                {!recruiterOnly && <p className="font-medium text-[#0F172A]">{a.companyName}</p>}
                <p className="text-[12px] text-[#64748B]">{a.driveTitle}</p>
              </div>
            ),
          },
          { key: 'appliedDate', label: 'Applied', render: (a) => formatDate(a.appliedDate) },
          {
            key: 'eligibility',
            label: 'Eligibility',
            render: (a) => {
              const s = students.find((st) => st.id === a.studentId);
              const d = drives.find((dr) => dr.id === a.driveId);
              const eligible = s && d ? evaluateEligibility(s, d).eligible : true;
              return <StatusBadge status={eligible ? 'Eligible' : 'Not Eligible'} showDot={false} />;
            },
          },
          {
            key: 'status',
            label: 'Status',
            render: (a) => <StatusBadge status={a.status} />,
          },
          {
            key: 'actions',
            label: 'Manage',
            align: 'right',
            render: (a) => (
              <div className="flex justify-end items-center gap-1.5">
                <Button variant="ghost" size="icon" aria-label={`View ${a.studentName}`} onClick={() => setViewing(a)}>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                {!['Selected', 'Rejected', 'Withdrawn'].includes(a.status) && (
                  <select
                    aria-label={`Update status for ${a.studentName}`}
                    value={a.status}
                    onChange={(e) => handleStatusChange(a, e.target.value)}
                    className="h-7 rounded-[6px] border border-[#E2E8F0] bg-white px-2 text-[12px] text-[#0F172A] cursor-pointer"
                  >
                    {APPLICATION_STATUSES.filter((s) => s !== 'Withdrawn').map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                )}
              </div>
            ),
          },
        ]}
      />
      <Pagination currentPage={page} totalItems={filtered.length} pageSize={pageSize} onPageChange={setPage} />

      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={viewing ? `${viewing.studentName} — ${viewing.companyName}` : 'Applicant'}
        description={viewing ? `${viewing.driveTitle} · ${viewing.studentRoll}` : ''}
        size="lg"
      >
        {viewing && (
          <div className="space-y-4 text-[13px]">
            {viewingStudent && (
              <div className="rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div><span className="text-[11px] text-[#64748B] block">CGPA</span><span className="font-semibold">{viewingStudent.academics.cgpa.toFixed(2)}</span></div>
                  <div><span className="text-[11px] text-[#64748B] block">10th / 12th</span><span className="font-semibold">{viewingStudent.academics.tenthPercentage}% / {viewingStudent.academics.twelfthPercentage}%</span></div>
                  <div><span className="text-[11px] text-[#64748B] block">Active Backlogs</span><span className="font-semibold">{viewingStudent.academics.activeBacklogs}</span></div>
                  <div><span className="text-[11px] text-[#64748B] block">Resume</span><span className="font-medium truncate block">{viewingStudent.resumeName || 'Not uploaded'}</span></div>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(viewingStudent.technicalSkills || []).map((sk) => (
                    <span key={sk} className="rounded-[4px] bg-white border border-[#E2E8F0] px-2 py-0.5 text-[11px]">{sk}</span>
                  ))}
                </div>
                {viewingDrive && (
                  <p className="text-[11px] text-[#64748B]">
                    Cutoff: CGPA {viewingDrive.eligibility.minCgpa.toFixed(1)}, Max Backlogs {viewingDrive.eligibility.maxActiveBacklogs}
                  </p>
                )}
              </div>
            )}
            <ApplicationTimeline status={viewing.status} history={viewing.history} />
          </div>
        )}
      </Modal>
    </div>
  );
}
