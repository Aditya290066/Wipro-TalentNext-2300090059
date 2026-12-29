import { apiClient, clearAccessToken, setAccessToken, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const authService = {
  async login(credentials) {
    if (USE_MOCK_API) return mockApi.login(credentials);
    const { data } = await apiClient.post('/api/auth/login', {
      email: credentials.email,
      password: credentials.password,
    });
    if (data?.accessToken) setAccessToken(data.accessToken);
    return data;
  },

  async registerStudent(payload) {
    if (USE_MOCK_API) return mockApi.registerStudent(payload);
    const { data } = await apiClient.post('/api/auth/register/student', payload);
    if (data?.accessToken) setAccessToken(data.accessToken);
    return data;
  },

  async registerRecruiter(payload) {
    if (USE_MOCK_API) return mockApi.registerRecruiter(payload);
    const { data } = await apiClient.post('/api/auth/register/recruiter', payload);
    return data;
  },

  async getCurrentUser() {
    if (USE_MOCK_API) return mockApi.getCurrentUser();
    try {
      const { data } = await apiClient.get('/api/auth/me');
      return data;
    } catch (err) {
      if (err.status === 401) return null;
      throw err;
    }
  },

  async logout() {
    if (USE_MOCK_API) return mockApi.logout();
    try {
      await apiClient.post('/api/auth/logout');
    } finally {
      clearAccessToken();
    }
    return { success: true };
  },
};
