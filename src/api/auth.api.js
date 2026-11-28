import api from './axios.config.js';

export const loginUser = async ({ email, password }) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const registerUser = async ({ nombre, email, password }) => {
  const { data } = await api.post('/auth/register', { nombre, email, password });
  return data;
};
