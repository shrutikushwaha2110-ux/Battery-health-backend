import axios from 'axios';

const API_BASE = 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (username, password, role = 'operator') =>
    api.post('/api/auth/register', { username, password, role }),
  login: (username, password) =>
    api.post('/api/auth/login', { username, password }),
  init: () => api.post('/api/auth/init', {}),
};

export const telemetryAPI = {
  ingest: (cellId, packId, voltage, temperature, chargeCycles) =>
    api.post('/api/telemetry', {
      cellId,
      packId,
      voltage,
      temperature,
      chargeCycles,
      timestamp: new Date().toISOString(),
    }),
  getByCell: (cellId, limit = 100, start, end) =>
    api.get(`/api/telemetry/cell/${cellId}`, {
      params: { limit, start, end },
    }),
  getTrends: (cellId, interval = 'minute', start, end) =>
    api.get(`/api/telemetry/trends/${cellId}`, {
      params: { interval, start, end },
    }),
  getAnomalies: (cellId, since = 24) =>
    api.get(`/api/telemetry/anomalies/${cellId}`, {
      params: { since },
    }),
};

export const healthCheck = () => api.get('/health');

export default api;
