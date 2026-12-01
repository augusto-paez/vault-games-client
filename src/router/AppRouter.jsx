import { Route, Routes } from 'react-router';
import AdminRoute from './AdminRoute.jsx';
import ProfileRoute from './ProfileRoute.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import HomePage from '../pages/HomePage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ProfileSelectorPage from '../pages/ProfileSelectorPage.jsx';
import ProfilesPage from '../pages/ProfilesPage.jsx';
import CatalogPage from '../pages/CatalogPage.jsx';
import GameDetailPage from '../pages/GameDetailPage.jsx';
import WatchlistPage from '../pages/WatchlistPage.jsx';
import AdminPage from '../pages/AdminPage.jsx';

const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 p-8 text-center transition-colors">
    404 — Página no encontrada
  </div>
);

const AppRouter = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/games/public/:id" element={<GameDetailPage isPublic />} />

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

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRouter;
