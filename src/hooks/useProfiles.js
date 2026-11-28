import { useCallback, useEffect, useState } from 'react';
import {
  createProfile,
  deleteProfile,
  getProfiles,
  updateProfile,
} from '../api/profile.api.js';

const useProfiles = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProfiles();
      setProfiles(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar los perfiles');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfiles();
  }, [fetchProfiles]);

  const addProfile = async (payload) => {
    const newProfile = await createProfile(payload);
    setProfiles((prev) => [...prev, newProfile]);
    return newProfile;
  };

  const editProfile = async (profileId, payload) => {
    const updated = await updateProfile(profileId, payload);
    setProfiles((prev) => prev.map((p) => (p._id === profileId ? updated : p)));
    return updated;
  };

  const removeProfile = async (profileId) => {
    await deleteProfile(profileId);
    setProfiles((prev) => prev.filter((p) => p._id !== profileId));
  };

  return {
    profiles,
    loading,
    error,
    fetchProfiles,
    addProfile,
    editProfile,
    removeProfile,
  };
};

export default useProfiles;
