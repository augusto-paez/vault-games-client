import api from './axios.config.js';

export const getProfiles = async () => {
  const { data } = await api.get('/profiles');
  return data;
};

export const getProfileById = async (profileId) => {
  const { data } = await api.get(`/profiles/${profileId}`);
  return data;
};

export const createProfile = async (payload) => {
  const { data } = await api.post('/profiles', payload);
  return data;
};

export const updateProfile = async (profileId, payload) => {
  const { data } = await api.put(`/profiles/${profileId}`, payload);
  return data;
};

export const deleteProfile = async (profileId) => {
  const { data } = await api.delete(`/profiles/${profileId}`);
  return data;
};

export const addToWatchlist = async (profileId, gameId) => {
  const { data } = await api.post(`/profiles/${profileId}/watchlist`, { gameId });
  return data;
};

export const removeFromWatchlist = async (profileId, gameId) => {
  const { data } = await api.delete(`/profiles/${profileId}/watchlist/${gameId}`);
  return data;
};
