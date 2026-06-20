import axios from 'axios';
import { getToken, clearAuthStorage } from '../utils/storage';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthStorage();
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export function getErrorMessage(error) {
  const data = error.response?.data;
  if (!data) return 'Erro de conexão com o servidor.';
  if (data.details?.length) {
    return data.details.map((d) => d.msg || d.message).join(', ');
  }
  return data.error || data.message || 'Ocorreu um erro inesperado.';
}

export default api;
