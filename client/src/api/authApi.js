import api from './axiosInstance';

// Each function returns response.data, which is the JSON body from the backend

export const register = async ({ name, email, password }) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data; // { message, token, user: { id, name, email } }
};

export const login = async ({ email, password }) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data; // { message, token, user: { id, name, email } }
};

export const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data; // { user: { id, name, email, createdAt } }
};