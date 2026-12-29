import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { StudentLayout } from '../layouts/StudentLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { RecruiterLayout } from '../layouts/RecruiterLayout';
import { ProtectedRoute } from './ProtectedRoute';

// Public & Auth
import { LandingPage } from '../pages/public/LandingPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { StudentRegisterPage } from '../pages/auth/StudentRegisterPage';
import { RecruiterRegisterPage } from '../pages/auth/RecruiterRegisterPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { UnauthorizedPage } from '../pages/errors/UnauthorizedPage';
import { NotFoundPage } from '../pages/errors/NotFoundPage';

// Shared Portal Pages
import { NotificationsPage } from '../pages/common/NotificationsPage';
import { SettingsPage } from '../pages/common/SettingsPage';

// Student Portal
import { StudentDashboard } from '../pages/student/StudentDashboard';
import { StudentProfilePage } from '../pages/student/StudentProfilePage';
import { StudentAcademicsPage } from '../pages/student/StudentAcademicsPage';
import { StudentDrivesPage } from '../pages/student/StudentDrivesPage';
import { StudentDriveDetailPage } from '../pages/student/StudentDriveDetailPage';
import { StudentApplicationsPage } from '../pages/student/StudentApplicationsPage';
import { StudentTestsPage } from '../pages/student/StudentTestsPage';
import { StudentInterviewsPage } from '../pages/student/StudentInterviewsPage';

// Admin Portal
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { AdminStudentsPage } from '../pages/admin/AdminStudentsPage';
import { AdminCompaniesPage } from '../pages/admin/AdminCompaniesPage';
import { AdminRecruitersPage } from '../pages/admin/AdminRecruitersPage';
import { AdminDrivesPage } from '../pages/admin/AdminDrivesPage';
import { AdminEligibilityPage } from '../pages/admin/AdminEligibilityPage';
import { AdminApplicationsPage } from '../pages/admin/AdminApplicationsPage';
import { AdminTestsPage } from '../pages/admin/AdminTestsPage';
import { AdminInterviewsPage } from '../pages/admin/AdminInterviewsPage';
import { AdminResultsPage } from '../pages/admin/AdminResultsPage';
import { AdminAnalyticsPage } from '../pages/admin/AdminAnalyticsPage';

// Recruiter Portal
import { RecruiterDashboard } from '../pages/recruiter/RecruiterDashboard';
import { RecruiterCompanyPage } from '../pages/recruiter/RecruiterCompanyPage';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register/student" element={<StudentRegisterPage />} />
        <Route path="/register/recruiter" element={<RecruiterRegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Student Portal */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="profile" element={<StudentProfilePage />} />
            <Route path="academics" element={<StudentAcademicsPage />} />
            <Route path="drives" element={<StudentDrivesPage />} />
            <Route path="drives/:driveId" element={<StudentDriveDetailPage />} />
            <Route path="applications" element={<StudentApplicationsPage />} />
            <Route path="tests" element={<StudentTestsPage />} />
            <Route path="interviews" element={<StudentInterviewsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Placement Officer / Admin Portal */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="students" element={<AdminStudentsPage />} />
            <Route path="companies" element={<AdminCompaniesPage />} />
            <Route path="recruiters" element={<AdminRecruitersPage />} />
            <Route path="drives" element={<AdminDrivesPage />} />
            <Route path="eligibility" element={<AdminEligibilityPage />} />
            <Route path="applications" element={<AdminApplicationsPage />} />
            <Route path="tests" element={<AdminTestsPage />} />
            <Route path="interviews" element={<AdminInterviewsPage />} />
            <Route path="results" element={<AdminResultsPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Recruiter Portal */}
        <Route element={<ProtectedRoute allowedRoles={['recruiter']} />}>
          <Route path="/recruiter" element={<RecruiterLayout />}>
            <Route index element={<RecruiterDashboard />} />
            <Route path="company" element={<RecruiterCompanyPage />} />
            <Route path="drives" element={<AdminDrivesPage recruiterOnly />} />
            <Route path="applicants" element={<AdminApplicationsPage recruiterOnly />} />
            <Route path="tests" element={<AdminTestsPage recruiterOnly />} />
            <Route path="interviews" element={<AdminInterviewsPage recruiterOnly />} />
            <Route path="results" element={<AdminResultsPage recruiterOnly />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
