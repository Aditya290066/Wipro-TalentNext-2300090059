import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { studentService } from '../services/studentService';
import { companyService } from '../services/companyService';
import { placementService } from '../services/placementService';
import { applicationService } from '../services/applicationService';
import { notificationService } from '../services/notificationService';
import { eligibilityService } from '../services/eligibilityService';
import { useAuth } from './AuthContext';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [drives, setDrives] = useState([]);
  const [applications, setApplications] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [selectionResults, setSelectionResults] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshData = useCallback(async () => {
    try {
      setError(null);
      const [
        stuList,
        compList,
        recList,
        drvList,
        appList,
        trList,
        ivList,
        selList,
        notList,
      ] = await Promise.all([
        studentService.getAll(),
        companyService.getAll(),
        companyService.getRecruiters(),
        placementService.getAll(),
        applicationService.getAll(),
        applicationService.getTestResults(),
        applicationService.getInterviews(),
        applicationService.getSelectionResults(),
        notificationService.getAll(),
      ]);
      setStudents(stuList);
      setCompanies(compList);
      setRecruiters(recList);
      setDrives(drvList);
      setApplications(appList);
      setTestResults(trList);
      setInterviews(ivList);
      setSelectionResults(selList);
      setNotifications(notList);
    } catch (err) {
      setError(err.message || 'Failed to load placement data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Wrapped domain actions that always go through the service layer and refresh the shared store
  const actions = {
    refreshData,
    async addStudent(payload) {
      const res = await studentService.create(payload);
      await refreshData();
      return res;
    },
    async updateStudent(id, updates) {
      const res = await studentService.update(id, updates);
      await refreshData();
      return res;
    },
    async deleteStudent(id) {
      await studentService.remove(id);
      await refreshData();
    },
    async updateAcademics(id, academics, options) {
      const res = await studentService.updateAcademics(id, academics, options);
      await refreshData();
      return res;
    },
    async verifyAcademics(id, status) {
      const res = await studentService.verifyAcademics(id, status);
      await refreshData();
      return res;
    },
    async addCompany(payload) {
      const res = await companyService.create(payload);
      await refreshData();
      return res;
    },
    async updateCompany(id, updates) {
      const res = await companyService.update(id, updates);
      await refreshData();
      return res;
    },
    async deleteCompany(id) {
      await companyService.remove(id);
      await refreshData();
    },
    async updateRecruiterApproval(recruiterId, status) {
      const res = await companyService.updateRecruiterApproval(recruiterId, status);
      await refreshData();
      return res;
    },
    async addDrive(payload) {
      const res = await placementService.create(payload, user);
      await refreshData();
      return res;
    },
    async updateDrive(id, updates) {
      const res = await placementService.update(id, updates, user);
      await refreshData();
      return res;
    },
    async saveEligibilityCriteria(driveId, criteria) {
      const res = await eligibilityService.saveCriteria(driveId, criteria, user);
      await refreshData();
      return res;
    },
    async applyToDrive(studentId, driveId) {
      const res = await applicationService.apply({ studentId, driveId });
      await refreshData();
      return res;
    },
    async updateApplicationStatus(applicationId, status, note) {
      const res = await applicationService.updateStatus(applicationId, status, note, user);
      await refreshData();
      return res;
    },
    async withdrawApplication(applicationId, studentId) {
      const res = await applicationService.withdraw(applicationId, studentId);
      await refreshData();
      return res;
    },
    async saveTestResult(payload) {
      const res = await applicationService.saveTestResult(payload, user);
      await refreshData();
      return res;
    },
    async saveInterview(payload) {
      const res = await applicationService.saveInterview(payload, user);
      await refreshData();
      return res;
    },
    async saveSelectionResult(payload) {
      const res = await applicationService.saveSelectionResult(payload, user);
      await refreshData();
      return res;
    },
    async markNotificationRead(id) {
      await notificationService.markRead(id);
      await refreshData();
    },
    async markAllNotificationsRead(role, recipientId) {
      await notificationService.markAllRead(role, recipientId);
      await refreshData();
    },
    async resetDemoData() {
      await notificationService.resetDemoData();
      await refreshData();
    },
  };

  return (
    <AppDataContext.Provider
      value={{
        students,
        companies,
        recruiters,
        drives,
        applications,
        testResults,
        interviews,
        selectionResults,
        notifications,
        loading,
        error,
        ...actions,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used inside AppDataProvider.');
  }
  return ctx;
}
