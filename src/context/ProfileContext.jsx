import { createContext, useContext, useState } from 'react';

const PROFILE_KEY = 'vg_active_profile';

const ProfileContext = createContext(null);

const loadStoredProfile = () => {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const ProfileProvider = ({ children }) => {
  const [activeProfile, setActiveProfile] = useState(() => loadStoredProfile());

  const selectProfile = (profile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    setActiveProfile(profile);
  };

  const clearProfile = () => {
    localStorage.removeItem(PROFILE_KEY);
    setActiveProfile(null);
  };

  return (
    <ProfileContext.Provider value={{ activeProfile, selectProfile, clearProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile debe usarse dentro de ProfileProvider');
  }
  return ctx;
};

export default ProfileContext;
