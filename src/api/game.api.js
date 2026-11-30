import api from './axios.config.js';

export const getGames = async (params = {}) => {
  const { data } = await api.get('/games', { params });
  return data;
};

export const getGameById = async (gameId) => {
  const { data } = await api.get(`/games/${gameId}`);
  return data;
};

export const createGame = async (payload) => {
  const { data } = await api.post('/games', payload);
  return data;
};

export const updateGame = async (gameId, payload) => {
  const { data } = await api.put(`/games/${gameId}`, payload);
  return data;
};

export const deleteGame = async (gameId) => {
  const { data } = await api.delete(`/games/${gameId}`);
  return data;
};
