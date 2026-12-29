import React from 'react';
import {
  Award,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  ClipboardCheck,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';

const RECRUITER_NAV = [
  { label: 'Dashboard', to: '/recruiter', icon: LayoutDashboard, end: true },
  { label: 'Company Profile', to: '/recruiter/company', icon: Building2 },
  { label: 'Placement Drives', to: '/recruiter/drives', icon: Briefcase },
  { label: 'Applicants', to: '/recruiter/applicants', icon: Users },
  { label: 'Test Results', to: '/recruiter/tests', icon: ClipboardCheck },
  { label: 'Interviews', to: '/recruiter/interviews', icon: Calendar },
  { label: 'Selection Results', to: '/recruiter/results', icon: Award },
  { label: 'Notifications', to: '/recruiter/notifications', icon: Bell, badgeKey: 'notifications' },
  { label: 'Settings', to: '/recruiter/settings', icon: Settings },
];

export function RecruiterLayout() {
  return (
    <DashboardLayout
      navItems={RECRUITER_NAV}
      rolePrefix="/recruiter"
      roleTitle="Recruiter Portal"
    />
  );
}
