import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { useProfile } from '../context/ProfileContext.jsx';

// Redirige al selector si el usuario está autenticado pero no tiene un perfil activo.
const ProfileRoute = () => {
  const { isAuthenticated } = useAuth();
  const { activeProfile } = useProfile();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!activeProfile) {
    return <Navigate to="/profiles" replace />;
  }

  return <Outlet />;
};

export default ProfileRoute;
