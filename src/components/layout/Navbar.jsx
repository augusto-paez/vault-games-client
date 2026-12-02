import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import { useProfile } from '../../context/ProfileContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

/**
 * Navbar compartido para todas las páginas.
 * Funciona tanto para usuarios autenticados como no autenticados.
 */
const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { clearProfile } = useProfile();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    setSidebarOpen(false);
    clearProfile();
    logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
    }`;

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">

          {/* Izquierda: logo */}
          <Link
            to="/"
            className="text-lg font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 shrink-0"
          >
            <img src="/favicon.svg" alt="Vault Games" className="w-6 h-6" />
            Vault Games
          </Link>

          {/* Centro: navegación principal */}
          <nav className="flex items-center gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
            <NavLink to="/catalog" className={navLinkClass}>
              Catálogo
            </NavLink>
          </nav>

          {/* Derecha: botón hamburguesa */}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú"
            className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white dark:bg-gray-800 shadow-xl flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header del sidebar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <span className="font-semibold text-gray-800 dark:text-gray-100">Menú</span>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar menú"
            className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Contenido del sidebar */}
        <nav className="flex flex-col flex-1 px-6 py-6 gap-4">

          {/* Email del usuario (solo si está autenticado) */}
          {isAuthenticated && (
            <>
              <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                {user?.email}
              </div>
              <hr className="border-gray-200 dark:border-gray-700" />
            </>
          )}

          {/* Mi lista (solo autenticados) */}
          {isAuthenticated && (
            <Link
              to="/watchlist"
              onClick={() => setSidebarOpen(false)}
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Mi lista
            </Link>
          )}

          {/* Admin (solo si corresponde) */}
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setSidebarOpen(false)}
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Admin
            </Link>
          )}

          {isAuthenticated && <hr className="border-gray-200 dark:border-gray-700" />}

          {/* Toggle de tema */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            {isDark ? (
              <>
                <span aria-hidden="true">☀️</span>
                Claro
              </>
            ) : (
              <>
                <span aria-hidden="true">🌙</span>
                Oscuro
              </>
            )}
          </button>

          {/* Login / Registro para no autenticados */}
          {!isAuthenticated && (
            <>
              <hr className="border-gray-200 dark:border-gray-700" />
              <Link
                to="/login"
                onClick={() => setSidebarOpen(false)}
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Iniciar sesión
              </Link>
              <Link
                to="/register"
                onClick={() => setSidebarOpen(false)}
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Registrarse
              </Link>
            </>
          )}
        </nav>

        {/* Cerrar sesión al fondo (solo autenticados) */}
        {isAuthenticated && (
          <div className="px-6 py-5 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full px-3 py-2 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-800 transition-colors cursor-pointer"
            >
              Cerrar sesión
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Navbar;
