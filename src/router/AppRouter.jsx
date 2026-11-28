import { Route, Routes } from 'react-router';
import AdminRoute from './AdminRoute.jsx';
import ProfileRoute from './ProfileRoute.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

// Páginas — se implementarán en las Etapas 6 a 10.
const LoginPage = () => <div className="p-8 text-center">Login — Etapa 6</div>;
const RegisterPage = () => <div className="p-8 text-center">Register — Etapa 6</div>;
const ProfileSelectorPage = () => <div className="p-8 text-center">Selector de perfiles — Etapa 7</div>;
const ProfilesPage = () => <div className="p-8 text-center">Gestión de perfiles — Etapa 7</div>;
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
