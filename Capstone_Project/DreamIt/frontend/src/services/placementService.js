import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const placementService = {
  async getAll() {
    if (USE_MOCK_API) return mockApi.getDrives();
    const { data } = await apiClient.get('/api/placements');
    return data;
  },

  async getById(id) {
    if (USE_MOCK_API) {
      const drives = await mockApi.getDrives();
      return drives.find((d) => d.id === id) || null;
    }
    const { data } = await apiClient.get(`/api/placements/${id}`);
    return data;
  },

  async getByCompany(companyId) {
    if (USE_MOCK_API) {
      const drives = await mockApi.getDrives();
      return drives.filter((d) => d.companyId === companyId);
    }
    const { data } = await apiClient.get(`/api/placements/company/${companyId}`);
    return data;
  },

  async create(payload, actor) {
    if (USE_MOCK_API) return mockApi.createDrive(payload, actor);
    const { data } = await apiClient.post('/api/placements', payload);
    return data;
  },

  async update(id, updates, actor) {
    if (USE_MOCK_API) return mockApi.updateDrive(id, updates, actor);
    const { data } = await apiClient.put(`/api/placements/${id}`, updates);
    return data;
  },

  async remove(id, actor) {
    if (USE_MOCK_API) return mockApi.updateDrive(id, { status: 'Archived' }, actor);
    const { data } = await apiClient.delete(`/api/placements/${id}`);
    return data;
  },
};
