import axios from 'axios';
import { getToken } from '../utils/token.utils.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Inyecta el token en cada request para no tener que pasarlo manualmente en cada llamada.
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
