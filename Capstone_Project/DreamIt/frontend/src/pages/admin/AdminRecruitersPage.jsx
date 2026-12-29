import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { DataTable } from '../../components/tables/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Tabs } from '../../components/common/Tabs';
import { useAppData } from '../../context/AppDataContext';
import { formatDate } from '../../utils/formatters';

export function AdminRecruitersPage() {
  const { recruiters, updateRecruiterApproval } = useAppData();
  const [tab, setTab] = useState('Pending');

  const filtered = useMemo(() => {
    if (tab === 'All') return recruiters;
    return recruiters.filter((r) => r.approvalStatus === tab);
  }, [recruiters, tab]);

  const handleAction = async (rec, status) => {
    try {
      await updateRecruiterApproval(rec.id, status);
      toast.success(`${rec.name} (${rec.companyName}) marked as ${status}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Recruiter Approvals"
        description="Review pending recruiter registrations and control recruiter portal access."
      />

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: 'Pending', label: 'Pending', count: recruiters.filter((r) => r.approvalStatus === 'Pending').length },
          { id: 'Approved', label: 'Approved', count: recruiters.filter((r) => r.approvalStatus === 'Approved').length },
          { id: 'Rejected', label: 'Rejected', count: recruiters.filter((r) => r.approvalStatus === 'Rejected').length },
          { id: 'Suspended', label: 'Suspended', count: recruiters.filter((r) => r.approvalStatus === 'Suspended').length },
          { id: 'All', label: 'All', count: recruiters.length },
        ]}
      />

      <DataTable
        caption="Recruiter registration approvals"
        rows={filtered}
        emptyTitle={`No ${tab.toLowerCase()} recruiters`}
        emptyDescription="Recruiter registrations will appear here once submitted."
        columns={[
          { key: 'name', label: 'Recruiter', render: (r) => (<div><p className="font-medium">{r.name}</p><p className="text-[12px] text-[#64748B]">{r.email}</p></div>) },
          { key: 'companyName', label: 'Company', render: (r) => <span className="font-medium">{r.companyName}</span> },
          { key: 'designation', label: 'Designation' },
          { key: 'registeredAt', label: 'Registered', render: (r) => formatDate(r.registeredAt) },
          { key: 'approvalStatus', label: 'Status', render: (r) => <StatusBadge status={r.approvalStatus} /> },
          {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            render: (r) => (
              <div className="flex justify-end gap-1.5">
                {r.approvalStatus !== 'Approved' && (
                  <Button variant="primary" size="xs" onClick={() => handleAction(r, 'Approved')}>
                    Approve
                  </Button>
                )}
                {r.approvalStatus === 'Pending' && (
                  <Button variant="dangerOutline" size="xs" onClick={() => handleAction(r, 'Rejected')}>
                    Reject
                  </Button>
                )}
                {r.approvalStatus === 'Approved' && (
                  <Button variant="secondary" size="xs" onClick={() => handleAction(r, 'Suspended')}>
                    Suspend
                  </Button>
                )}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
