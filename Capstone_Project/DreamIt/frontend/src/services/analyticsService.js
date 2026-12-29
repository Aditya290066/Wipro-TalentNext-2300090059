import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const analyticsService = {
  async getOverview(filters = {}) {
    if (USE_MOCK_API) return mockApi.getAnalytics(filters);
    const { data } = await apiClient.get('/api/analytics/overview', { params: filters });
    return data;
  },

  async getDepartments(filters = {}) {
    if (USE_MOCK_API) {
      const result = await mockApi.getAnalytics(filters);
      return result.departmentStats;
    }
    const { data } = await apiClient.get('/api/analytics/departments', { params: filters });
    return data;
  },

  async getCompanies(filters = {}) {
    if (USE_MOCK_API) {
      const result = await mockApi.getAnalytics(filters);
      return result.companyStats;
    }
    const { data } = await apiClient.get('/api/analytics/companies', { params: filters });
    return data;
  },

  async getPlacementTrends(filters = {}) {
    if (USE_MOCK_API) {
      const result = await mockApi.getAnalytics(filters);
      return result.monthlyTrends;
    }
    const { data } = await apiClient.get('/api/analytics/placement-trends', { params: filters });
    return data;
  },
};
