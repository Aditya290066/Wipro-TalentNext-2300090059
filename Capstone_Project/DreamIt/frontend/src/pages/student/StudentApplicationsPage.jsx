import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { DataTable } from '../../components/tables/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ApplicationTimeline } from '../../components/common/ApplicationTimeline';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { formatDate } from '../../utils/formatters';

export function StudentApplicationsPage() {
  const { user } = useAuth();
  const { applications, withdrawApplication } = useAppData();

  const [selected, setSelected] = useState(null);
  const [withdrawTarget, setWithdrawTarget] = useState(null);
  const [withdrawing, setWithdrawing] = useState(false);

  const studentId = user?.studentId || user?.id;
  const myApps = useMemo(
    () => applications.filter((a) => a.studentId === studentId),
    [applications, studentId]
  );

  const handleWithdraw = async () => {
    if (!withdrawTarget) return;
    setWithdrawing(true);
    try {
      await withdrawApplication(withdrawTarget.id, studentId);
      toast.success('Application withdrawn.');
      setWithdrawTarget(null);
    } catch (err) {
      toast.error(err.message || 'Unable to withdraw application.');
    } finally {
      setWithdrawing(false);
    }
  };

  const columns = [
    {
      key: 'companyName',
      label: 'Company',
      render: (a) => <span className="font-medium text-[#0F172A]">{a.companyName}</span>,
    },
    { key: 'driveTitle', label: 'Job Role' },
    { key: 'appliedDate', label: 'Applied Date', render: (a) => formatDate(a.appliedDate) },
    { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
    { key: 'nextRound', label: 'Next Round' },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (a) => (
        <div className="flex justify-end gap-1.5">
          <Button variant="secondary" size="xs" onClick={() => setSelected(a)}>
            View Timeline
          </Button>
          {!['Selected', 'Rejected', 'Withdrawn'].includes(a.status) && (
            <Button variant="dangerOutline" size="xs" onClick={() => setWithdrawTarget(a)}>
              Withdraw
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Applications"
        description="Track every placement application from submission through final selection."
      />

      <DataTable
        caption="My submitted placement applications"
        columns={columns}
        rows={myApps}
        emptyTitle="No applications submitted"
        emptyDescription="Explore open placement drives and apply to roles matching your eligibility."
      />

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.companyName} — ${selected.driveTitle}` : 'Application'}
        description={selected ? `Applied on ${formatDate(selected.appliedDate)}` : ''}
        size="md"
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div>
                <p className="text-[12px] text-[#64748B]">Current Status</p>
                <p className="text-[13px] font-medium text-[#0F172A] mt-0.5">{selected.latestUpdate}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <ApplicationTimeline status={selected.status} history={selected.history} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(withdrawTarget)}
        onClose={() => setWithdrawTarget(null)}
        onConfirm={handleWithdraw}
        loading={withdrawing}
        title="Withdraw application?"
        message={`Are you sure you want to withdraw your application for ${withdrawTarget?.driveTitle} at ${withdrawTarget?.companyName}?`}
        confirmLabel="Withdraw"
      />
    </div>
  );
}
