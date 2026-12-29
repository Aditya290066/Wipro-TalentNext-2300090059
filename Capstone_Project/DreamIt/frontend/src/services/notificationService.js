import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const notificationService = {
  async getAll() {
    if (USE_MOCK_API) return mockApi.getNotifications();
    const { data } = await apiClient.get('/api/notifications');
    return data;
  },

  async markRead(id) {
    if (USE_MOCK_API) return mockApi.markNotificationRead(id);
    const { data } = await apiClient.put(`/api/notifications/${id}/read`);
    return data;
  },

  async markAllRead(role, recipientId) {
    if (USE_MOCK_API) return mockApi.markAllNotificationsRead(role, recipientId);
    const { data } = await apiClient.put('/api/notifications/read-all');
    return data;
  },

  async resetDemoData() {
    if (USE_MOCK_API) return mockApi.resetDemoData();
    throw new Error('Demo data reset is only available in mock API mode.');
  },
};
