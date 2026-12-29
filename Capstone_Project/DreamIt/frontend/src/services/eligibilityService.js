import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';
import { evaluateEligibility, previewEligibilityForStudents } from '../utils/eligibility';

export const eligibilityService = {
  async checkStudentDrive(studentId, driveId) {
    if (USE_MOCK_API) {
      const [student, drives] = await Promise.all([
        mockApi.getStudentById(studentId),
        mockApi.getDrives(),
      ]);
      const drive = drives.find((d) => d.id === driveId);
      return evaluateEligibility(student, drive);
    }
    const { data } = await apiClient.get(`/api/eligibility/${studentId}/${driveId}`);
    return data;
  },

  async getEligibleStudentsForDrive(driveId) {
    if (USE_MOCK_API) {
      const [students, drives] = await Promise.all([
        mockApi.getStudents(),
        mockApi.getDrives(),
      ]);
      const drive = drives.find((d) => d.id === driveId);
      return previewEligibilityForStudents(students, drive?.eligibility || {});
    }
    const { data } = await apiClient.get(`/api/eligibility/drive/${driveId}/students`);
    return data;
  },

  async saveCriteria(driveId, criteria, actor) {
    if (USE_MOCK_API) return mockApi.updateDriveEligibility(driveId, criteria, actor);
    const { data } = await apiClient.put(`/api/eligibility/criteria/${driveId}`, criteria);
    return data;
  },

  async createCriteria(payload) {
    if (USE_MOCK_API) return mockApi.updateDriveEligibility(payload.driveId, payload.criteria);
    const { data } = await apiClient.post('/api/eligibility/criteria', payload);
    return data;
  },
};
