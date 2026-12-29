import React from 'react';
import {
  Award,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Students', to: '/admin/students', icon: Users },
  { label: 'Companies', to: '/admin/companies', icon: Building2 },
  { label: 'Recruiter Approvals', to: '/admin/recruiters', icon: UserCheck },
  { label: 'Placement Drives', to: '/admin/drives', icon: Briefcase },
  { label: 'Eligibility Criteria', to: '/admin/eligibility', icon: ShieldCheck },
  { label: 'Applications', to: '/admin/applications', icon: FileText },
  { label: 'Test Results', to: '/admin/tests', icon: ClipboardCheck },
  { label: 'Interviews', to: '/admin/interviews', icon: Calendar },
  { label: 'Placement Results', to: '/admin/results', icon: Award },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Notifications', to: '/admin/notifications', icon: Bell, badgeKey: 'notifications' },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export function AdminLayout() {
  return (
    <DashboardLayout
      navItems={ADMIN_NAV}
      rolePrefix="/admin"
      roleTitle="Admin Portal"
    />
  );
}
