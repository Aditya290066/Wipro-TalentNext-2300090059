import axios from 'axios';

export const USE_MOCK_API = String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

/**
 * In-memory access token storage — keeps short-lived JWT access tokens out of localStorage.
 * Refresh tokens are managed via HttpOnly cookies by AuthService (/api/auth/refresh).
 */
let inMemoryAccessToken = null;
let refreshPromise = null;

export function setAccessToken(token) {
  inMemoryAccessToken = token || null;
}

export function getAccessToken() {
  return inMemoryAccessToken;
}

export function clearAccessToken() {
  inMemoryAccessToken = null;
}

/**
 * Centralized Axios client connected to Spring Cloud API Gateway.
 * When VITE_USE_MOCK_API=false, real HTTP calls are dispatched and errors are surfaced
 * without silently falling back to mock data.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    if (inMemoryAccessToken) {
      config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const ERROR_MESSAGES = {
  400: 'Bad request. Please review your input and try again.',
  401: 'Session expired or unauthorized. Please sign in again.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource was not found.',
  409: 'A conflicting record already exists.',
  422: 'Eligibility or business validation rejected this request.',
  500: 'An unexpected server error occurred.',
  503: 'A required placement service is temporarily unavailable. Please retry shortly.',
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    // Attempt a single token refresh on 401 (excluding auth login/refresh/logout calls)
    if (
      !USE_MOCK_API &&
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/api/auth/login') &&
      !originalRequest.url?.includes('/api/auth/refresh')
    ) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(`${API_BASE_URL}/api/auth/refresh`, {}, { withCredentials: true })
            .then((res) => {
              const newToken = res.data?.accessToken || null;
              setAccessToken(newToken);
              return newToken;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }
        const token = await refreshPromise;
        if (token) {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        }
      } catch {
        clearAccessToken();
      }
    }

    const serverMessage = error.response?.data?.message;
    const friendlyMessage =
      serverMessage || ERROR_MESSAGES[status] || error.message || 'Network request failed.';
    const normalized = new Error(friendlyMessage);
    normalized.status = status;
    normalized.response = error.response;
    return Promise.reject(normalized);
  }
);
