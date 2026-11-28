import { Route, Routes } from 'react-router';
import AdminRoute from './AdminRoute.jsx';
import ProfileRoute from './ProfileRoute.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ProfileSelectorPage from '../pages/ProfileSelectorPage.jsx';
import ProfilesPage from '../pages/ProfilesPage.jsx';

// Páginas — se implementarán en las Etapas 8 a 10.
const CatalogPage = () => <div className="p-8 text-center">Catálogo — Etapa 8</div>;
const GameDetailPage = () => <div className="p-8 text-center">Detalle de juego — Etapa 9</div>;
const WatchlistPage = () => <div className="p-8 text-center">Watchlist — Etapa 9</div>;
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
