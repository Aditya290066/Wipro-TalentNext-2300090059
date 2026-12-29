import { apiClient, USE_MOCK_API } from './api';
import { mockApi } from '../mocks/mockApi';

export const studentService = {
  async getAll() {
    if (USE_MOCK_API) return mockApi.getStudents();
    const { data } = await apiClient.get('/api/students');
    return data;
  },

  async getById(id) {
    if (USE_MOCK_API) return mockApi.getStudentById(id);
    const { data } = await apiClient.get(`/api/students/${id}`);
    return data;
  },

  async create(payload) {
    if (USE_MOCK_API) return mockApi.createStudent(payload);
    const { data } = await apiClient.post('/api/students', payload);
    return data;
  },

  async update(id, updates) {
    if (USE_MOCK_API) return mockApi.updateStudent(id, updates);
    const { data } = await apiClient.put(`/api/students/${id}`, updates);
    return data;
  },

  async remove(id) {
    if (USE_MOCK_API) return mockApi.deleteStudent(id);
    const { data } = await apiClient.delete(`/api/students/${id}`);
    return data;
  },

  async getAcademics(id) {
    if (USE_MOCK_API) {
      const stu = await mockApi.getStudentById(id);
      return stu.academics;
    }
    const { data } = await apiClient.get(`/api/students/${id}/academics`);
    return data;
  },

  async updateAcademics(id, academics, options) {
    if (USE_MOCK_API) return mockApi.updateStudentAcademics(id, academics, options);
    const { data } = await apiClient.put(`/api/students/${id}/academics`, academics);
    return data;
  },

  async verifyAcademics(id, status = 'Verified') {
    if (USE_MOCK_API) return mockApi.verifyStudentAcademics(id, status);
    const { data } = await apiClient.put(`/api/students/${id}/verify`, { status });
    return data;
  },
};
