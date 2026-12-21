import axios from 'axios';
import { TOKEN_KEY } from '../utils/constants';

// '/api' is forwarded to http://localhost:5000 by the Vite proxy
const api = axios.create({
  baseURL: '/api',
});

// Before every request: attach the token if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// After every response: if the server says 401 (expired or invalid token),
// clear the token and send the user to the login page.
// Login and register calls are skipped because a 401 there just means wrong credentials.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isAuthCall = url.includes('/auth/login') || url.includes('/auth/register');

    if (status === 401 && !isAuthCall) {
      localStorage.removeItem(TOKEN_KEY);

      const path = window.location.pathname;
      if (path !== '/login' && path !== '/register') {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;