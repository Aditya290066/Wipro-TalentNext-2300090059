import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const companyService = {
  async getAll() {
    if (USE_MOCK_API) return mockApi.getCompanies();
    const { data } = await apiClient.get('/api/companies');
    return data;
  },

  async getById(id) {
    if (USE_MOCK_API) {
      const list = await mockApi.getCompanies();
      return list.find((c) => c.id === id) || null;
    }
    const { data } = await apiClient.get(`/api/companies/${id}`);
    return data;
  },

  async create(payload) {
    if (USE_MOCK_API) return mockApi.createCompany(payload);
    const { data } = await apiClient.post('/api/companies', payload);
    return data;
  },

  async update(id, updates) {
    if (USE_MOCK_API) return mockApi.updateCompany(id, updates);
    const { data } = await apiClient.put(`/api/companies/${id}`, updates);
    return data;
  },

  async remove(id) {
    if (USE_MOCK_API) return mockApi.deleteCompany(id);
    const { data } = await apiClient.delete(`/api/companies/${id}`);
    return data;
  },

  async getRecruiters() {
    if (USE_MOCK_API) return mockApi.getRecruiters();
    const { data } = await apiClient.get('/api/companies/recruiters/pending');
    return data;
  },

  async updateRecruiterApproval(recruiterId, approvalStatus) {
    if (USE_MOCK_API) return mockApi.updateRecruiterApproval(recruiterId, approvalStatus);
    const { data } = await apiClient.put(`/api/companies/recruiters/${recruiterId}/approval`, {
      approvalStatus,
    });
    return data;
  },
};
