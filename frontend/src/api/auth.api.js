import { apiRequest, jsonBody } from './client';

export const authApi = {
  register: (body) => apiRequest('/api/auth/register', { method: 'POST', body: jsonBody(body), auth: false }),
  login: (body) => apiRequest('/api/auth/login', { method: 'POST', body: jsonBody(body), auth: false }),
  profile: ({ signal } = {}) => apiRequest('/api/auth/profile', { signal }),
  logout: () => apiRequest('/api/auth/logout', { method: 'POST', auth: false }),
  logoutAll: () => apiRequest('/api/auth/logout-all', { method: 'POST' }),
};
