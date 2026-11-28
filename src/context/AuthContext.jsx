import { createContext, useContext, useState } from 'react';
import { getToken, getUser, removeToken, removeUser, saveToken, saveUser } from '../utils/token.utils.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getToken());
  const [user, setUser] = useState(() => getUser());

  const login = (tokenValue, userData) => {
    saveToken(tokenValue);
    saveUser(userData);
    setToken(tokenValue);
    setUser(userData);
  };

  const logout = () => {
    removeToken();
    removeUser();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
};

export default AuthContext;
