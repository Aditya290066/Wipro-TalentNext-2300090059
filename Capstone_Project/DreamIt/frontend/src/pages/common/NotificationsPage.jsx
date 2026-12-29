import React, { useMemo, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { Tabs } from '../../components/common/Tabs';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { formatRelativeTime } from '../../utils/formatters';

export function NotificationsPage() {
  const { user } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppData();
  const [filter, setFilter] = useState('all');

  const mine = useMemo(() => {
    if (!user) return [];
    return notifications
      .filter(
        (n) =>
          n.recipientRole === user.role &&
          (user.role === 'admin' ||
            n.recipientId === user.id ||
            n.recipientId === user.studentId ||
            n.recipientId === user.recruiterId)
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [notifications, user]);

  const unreadCount = mine.filter((n) => !n.read).length;

  const filtered = useMemo(() => {
    if (filter === 'unread') return mine.filter((n) => !n.read);
    if (filter === 'read') return mine.filter((n) => n.read);
    return mine;
  }, [mine, filter]);

  const handleMarkAll = async () => {
    await markAllNotificationsRead(user.role, user.studentId || user.recruiterId || user.id);
    toast.success('All notifications marked as read.');
  };

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Stay informed on placement drives, applications, test results, interviews, and selections."
        actions={
          unreadCount > 0 && (
            <Button variant="secondary" size="sm" onClick={handleMarkAll}>
              <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Mark all as read ({unreadCount})
            </Button>
          )
        }
      />

      <Tabs
        activeTab={filter}
        onChange={setFilter}
        className="mb-4"
        tabs={[
          { id: 'all', label: 'All', count: mine.length },
          { id: 'unread', label: 'Unread', count: unreadCount },
          { id: 'read', label: 'Read', count: mine.length - unreadCount },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description={
            filter === 'unread'
              ? 'You are all caught up. No unread notifications remain.'
              : 'Notifications generated from placement activities will appear here.'
          }
        />
      ) : (
        <Card padding="p-0" className="divide-y divide-[#E2E8F0]">
          {filtered.map((n) => (
            <div
              key={n.id}
              className={`flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between ${
                n.read ? 'bg-white' : 'bg-[#EFF6FF]/40'
              }`}
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  {!n.read && (
                    <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-label="Unread" />
                  )}
                  <h3 className="text-[14px] font-semibold text-[#0F172A]">{n.title}</h3>
                  <StatusBadge status={n.type} tone="neutral" showDot={false} />
                </div>
                <p className="text-[13px] text-[#475569]">{n.message}</p>
                <p className="text-[12px] text-[#64748B]">{formatRelativeTime(n.createdAt)}</p>
              </div>
              {!n.read && (
                <Button
                  variant="ghost"
                  size="xs"
                  className="shrink-0 self-start"
                  onClick={() => markNotificationRead(n.id)}
                >
                  Mark as read
                </Button>
              )}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
