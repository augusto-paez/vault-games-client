import api from './axios.config.js';

export const getGames = async (params = {}) => {
  const { data } = await api.get('/games', { params });
  return data;
};

export const getGameById = async (gameId) => {
  const { data } = await api.get(`/games/${gameId}`);
  return data;
};
