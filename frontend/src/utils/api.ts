import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

interface ApiInstance extends AxiosInstance {
  setToken: (token: string) => void;
  clearToken: () => void;
}

const api = axios.create({
  baseURL: (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || 'http://127.0.0.1:4000',
}) as ApiInstance;

const authInterceptor = (config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('financeapp_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

api.interceptors.request.use(authInterceptor);

api.setToken = (token: string) => {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
};

api.clearToken = () => {
  delete api.defaults.headers.common.Authorization;
};

export default api;
