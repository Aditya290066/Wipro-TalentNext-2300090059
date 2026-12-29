import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { canApplyToDrive } from '../../utils/eligibility';
import { formatDate, formatPackage } from '../../utils/formatters';

export function StudentDriveDetailPage() {
  const { driveId } = useParams();
  const { user } = useAuth();
  const { students, companies, drives, applications, applyToDrive } = useAppData();
  const [applying, setApplying] = useState(false);

  const student = useMemo(
    () => students.find((s) => s.id === (user?.studentId || user?.id)),
    [students, user]
  );
  const drive = useMemo(() => drives.find((d) => d.id === driveId), [drives, driveId]);
  const company = useMemo(
    () => companies.find((c) => c.id === drive?.companyId),
    [companies, drive]
  );

  const check = useMemo(
    () => canApplyToDrive({ student, drive, existingApplications: applications }),
    [student, drive, applications]
  );

  const existingApp = useMemo(
    () =>
      applications.find(
        (a) => a.studentId === student?.id && a.driveId === drive?.id && a.status !== 'Withdrawn'
      ),
    [applications, student, drive]
  );

  if (!drive) {
    return (
      <EmptyState
        title="Placement drive not found"
        description="This drive may have been removed or the URL is invalid."
        action={
          <Link to="/student/drives">
            <Button variant="primary" size="sm">Back to Drives</Button>
          </Link>
        }
      />
    );
  }

  const handleApply = async () => {
    setApplying(true);
    try {
      await applyToDrive(student.id, drive.id);
      toast.success(`Applied successfully to ${drive.companyName}.`);
    } catch (err) {
      toast.error(err.message || 'Unable to submit application.');
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/student/drives"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] hover:text-[#0F172A] mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Placement Drives
        </Link>
        <PageHeader
          title={drive.title}
          description={`${drive.companyName} · ${drive.location} · ${drive.employmentType} · ${formatPackage(drive.ctcLpa)}`}
          actions={
            <div className="flex items-center gap-2">
              <StatusBadge status={drive.status} />
              {existingApp ? (
                <StatusBadge status={existingApp.status} />
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!check.allowed}
                  loading={applying}
                  onClick={handleApply}
                >
                  Apply Now
                </Button>
              )}
            </div>
          }
        />
      </div>

      {!existingApp && !check.allowed && (
        <div
          role="alert"
          className="rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]"
        >
          <p className="font-semibold">You cannot apply to this placement drive:</p>
          <ul className="mt-1 list-disc pl-5 space-y-0.5">
            {check.reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader title="Job Description & Responsibilities" />
            <p className="text-[14px] text-[#334155] leading-relaxed">{drive.description}</p>
            {drive.responsibilities && (
              <div className="mt-4">
                <h3 className="text-[14px] font-semibold text-[#0F172A]">Key Responsibilities</h3>
                <p className="mt-1 text-[14px] text-[#334155] leading-relaxed">{drive.responsibilities}</p>
              </div>
            )}
            <div className="mt-4">
              <h3 className="text-[14px] font-semibold text-[#0F172A]">Required Skills</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(drive.requiredSkills || []).map((sk) => (
                  <span
                    key={sk}
                    className="rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#0F172A]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Student Eligibility Comparison"
              subtitle="Automatic comparison of your academic profile against drive requirements"
            />
            <div className="table-scroll rounded-[6px] border border-[#E2E8F0]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[12px] uppercase text-[#64748B]">
                    <th scope="col" className="px-4 py-2.5 font-medium">Criterion</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Required</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Your Value</th>
                    <th scope="col" className="px-4 py-2.5 font-medium text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[13px]">
                  {check.eligibility.checks.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-2.5 font-medium text-[#0F172A]">{row.label}</td>
                      <td className="px-4 py-2.5 text-[#475569]">{row.required}</td>
                      <td className="px-4 py-2.5 text-[#0F172A]">{row.actual}</td>
                      <td className="px-4 py-2.5 text-right">
                        {row.passed ? (
                          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#15803D]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Pass
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#DC2626]">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Fail
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-[11px] text-[#64748B]">
              Eligibility checks are re-validated by EligibilityService upon submission.
            </p>
          </Card>

          <Card>
            <CardHeader title="Selection Rounds" />
            <ol className="space-y-2 text-[13px] text-[#334155]">
              {(drive.selectionRounds || []).map((round, i) => (
                <li key={round} className="flex items-center gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#F1F5F9] text-[12px] font-semibold text-[#0F172A]">
                    {i + 1}
                  </span>
                  <span>{round}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Important Dates" />
            <dl className="space-y-3 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-[#64748B]">Registration opens</dt>
                <dd className="font-medium text-[#0F172A]">{formatDate(drive.registrationStartDate)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B]">Application deadline</dt>
                <dd className="font-medium text-[#0F172A]">{formatDate(drive.applicationDeadline)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B]">Drive date</dt>
                <dd className="font-medium text-[#0F172A]">{formatDate(drive.driveDate)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B]">Vacancies</dt>
                <dd className="font-medium text-[#0F172A]">{drive.vacancies}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B]">Compensation</dt>
                <dd className="font-medium text-[#0F172A]">{formatPackage(drive.ctcLpa)}</dd>
              </div>
            </dl>
          </Card>

          {company && (
            <Card>
              <CardHeader title="Company Overview" />
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] font-semibold">
                  {company.initials}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0F172A]">{company.name}</p>
                  <p className="text-[12px] text-[#64748B]">{company.industry}</p>
                </div>
              </div>
              <p className="text-[13px] text-[#475569] leading-relaxed">{company.description}</p>
              <dl className="mt-3 space-y-1.5 text-[12px]">
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Headquarters</dt>
                  <dd className="text-[#0F172A]">{company.headquarters}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">HR Contact</dt>
                  <dd className="text-[#0F172A]">{company.hrContact}</dd>
                </div>
              </dl>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
