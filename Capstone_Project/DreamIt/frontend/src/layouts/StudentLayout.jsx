import React from 'react';
import {
  Bell,
  Briefcase,
  Calendar,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Settings,
  User,
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';

const STUDENT_NAV = [
  { label: 'Dashboard', to: '/student', icon: LayoutDashboard, end: true },
  { label: 'My Profile', to: '/student/profile', icon: User },
  { label: 'Academic Details', to: '/student/academics', icon: GraduationCap },
  { label: 'Placement Drives', to: '/student/drives', icon: Briefcase },
  { label: 'My Applications', to: '/student/applications', icon: FileText },
  { label: 'Test Results', to: '/student/tests', icon: ClipboardCheck },
  { label: 'Interviews', to: '/student/interviews', icon: Calendar },
  { label: 'Notifications', to: '/student/notifications', icon: Bell, badgeKey: 'notifications' },
  { label: 'Settings', to: '/student/settings', icon: Settings },
];

export function StudentLayout() {
  return (
    <DashboardLayout
      navItems={STUDENT_NAV}
      rolePrefix="/student"
      roleTitle="Student Portal"
    />
  );
}
