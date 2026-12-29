import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const applicationService = {
  async getAll() {
    if (USE_MOCK_API) return mockApi.getApplications();
    const { data } = await apiClient.get('/api/applications');
    return data;
  },

  async getByStudent(studentId) {
    if (USE_MOCK_API) {
      const all = await mockApi.getApplications();
      return all.filter((a) => a.studentId === studentId);
    }
    const { data } = await apiClient.get(`/api/applications/student/${studentId}`);
    return data;
  },

  async getByDrive(driveId) {
    if (USE_MOCK_API) {
      const all = await mockApi.getApplications();
      return all.filter((a) => a.driveId === driveId);
    }
    const { data } = await apiClient.get(`/api/applications/drive/${driveId}`);
    return data;
  },

  async apply({ studentId, driveId }) {
    if (USE_MOCK_API) return mockApi.applyToDrive({ studentId, driveId });
    const { data } = await apiClient.post('/api/applications', { studentId, driveId });
    return data;
  },

  async updateStatus(id, status, note, actor) {
    if (USE_MOCK_API) return mockApi.updateApplicationStatus(id, status, note, actor);
    const { data } = await apiClient.put(`/api/applications/${id}/status`, { status, note });
    return data;
  },

  async withdraw(id, studentId) {
    if (USE_MOCK_API) return mockApi.withdrawApplication(id, studentId);
    const { data } = await apiClient.put(`/api/applications/${id}/withdraw`);
    return data;
  },

  // Test Results
  async getTestResults() {
    if (USE_MOCK_API) return mockApi.getTestResults();
    const { data } = await apiClient.get('/api/applications/test-results');
    return data;
  },

  async saveTestResult(payload, actor) {
    if (USE_MOCK_API) return mockApi.saveTestResult(payload, actor);
    const method = payload.id ? 'put' : 'post';
    const url = payload.id
      ? `/api/applications/test-results/${payload.id}`
      : '/api/applications/test-results';
    const { data } = await apiClient[method](url, payload);
    return data;
  },

  // Interviews
  async getInterviews() {
    if (USE_MOCK_API) return mockApi.getInterviews();
    const { data } = await apiClient.get('/api/applications/interviews');
    return data;
  },

  async saveInterview(payload, actor) {
    if (USE_MOCK_API) return mockApi.saveInterview(payload, actor);
    const method = payload.id ? 'put' : 'post';
    const url = payload.id
      ? `/api/applications/interviews/${payload.id}`
      : '/api/applications/interviews';
    const { data } = await apiClient[method](url, payload);
    return data;
  },

  // Selection Results
  async getSelectionResults() {
    if (USE_MOCK_API) return mockApi.getSelectionResults();
    const { data } = await apiClient.get('/api/applications/selection-results');
    return data;
  },

  async saveSelectionResult(payload, actor) {
    if (USE_MOCK_API) return mockApi.saveSelectionResult(payload, actor);
    const method = payload.id ? 'put' : 'post';
    const url = payload.id
      ? `/api/applications/selection-results/${payload.id}`
      : '/api/applications/selection-results';
    const { data } = await apiClient[method](url, payload);
    return data;
  },
};
