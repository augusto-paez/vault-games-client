import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

const AdminRoute = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/profiles" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
