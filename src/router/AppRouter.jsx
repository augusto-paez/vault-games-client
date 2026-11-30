import { Route, Routes } from 'react-router';
import AdminRoute from './AdminRoute.jsx';
import ProfileRoute from './ProfileRoute.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ProfileSelectorPage from '../pages/ProfileSelectorPage.jsx';
import ProfilesPage from '../pages/ProfilesPage.jsx';
import CatalogPage from '../pages/CatalogPage.jsx';
import GameDetailPage from '../pages/GameDetailPage.jsx';
import WatchlistPage from '../pages/WatchlistPage.jsx';

// Página — se implementará en la Etapa 10.
const AdminPage = () => <div className="p-8 text-center">Panel Admin — Etapa 10</div>;
const NotFoundPage = () => <div className="p-8 text-center">404 — Página no encontrada</div>;

const AppRouter = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Rutas que requieren autenticación */}
      <Route element={<ProtectedRoute />}>
        <Route path="/profiles" element={<ProfileSelectorPage />} />
        <Route path="/profiles/manage" element={<ProfilesPage />} />
      </Route>

      {/* Rutas que requieren autenticación Y perfil activo */}
      <Route element={<ProfileRoute />}>
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/games/:id" element={<GameDetailPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
      </Route>

      {/* Ruta exclusiva para admin */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminPage />} />
      </Route>

      {/* Redirigir raíz al login */}
      <Route path="/" element={<LoginPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRouter;
