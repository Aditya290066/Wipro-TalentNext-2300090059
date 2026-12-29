import React, { useMemo } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { DataTable } from '../../components/tables/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { formatDate } from '../../utils/formatters';

export function StudentTestsPage() {
  const { user } = useAuth();
  const { testResults } = useAppData();

  const studentId = user?.studentId || user?.id;
  const myResults = useMemo(
    () => testResults.filter((t) => t.published && t.studentId === studentId),
    [testResults, studentId]
  );

  const columns = [
    { key: 'companyName', label: 'Company', render: (r) => <span className="font-medium">{r.companyName}</span> },
    { key: 'driveTitle', label: 'Placement Drive' },
    { key: 'testType', label: 'Test Type' },
    { key: 'testDate', label: 'Date', render: (r) => formatDate(r.testDate) },
    { key: 'score', label: 'Score', render: (r) => <span className="font-semibold tabular-nums">{r.score} / {r.maxMarks}</span> },
    { key: 'qualifyingMarks', label: 'Qualifying', render: (r) => `${r.qualifyingMarks} marks` },
    {
      key: 'qualified',
      label: 'Result',
      render: (r) => <StatusBadge status={r.qualified ? 'Qualified' : 'Not Qualified'} />,
    },
    { key: 'feedback', label: 'Recruiter Feedback', cellClassName: 'max-w-[240px] text-[#475569]' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Test Results"
        description="Published aptitude and technical assessment scores with recruiter feedback."
      />
      <DataTable
        caption="Published student test results"
        columns={columns}
        rows={myResults}
        emptyTitle="No test results published yet"
        emptyDescription="Once a recruiter publishes aptitude or technical test scores, they will appear here."
      />
    </div>
  );
}
