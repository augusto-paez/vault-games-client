import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import { useProfile } from '../../context/ProfileContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

/**
 * Navbar compartido para todas las páginas que requieren sesión.
 *
 * Props:
 *  - backTo:    ruta del link "volver" (string, opcional)
 *  - backLabel: texto del link "volver" (string, opcional)
 *  - actions:   nodos adicionales a mostrar en el lado derecho (ReactNode, opcional)
 */
const Navbar = ({ backTo, backLabel, actions }) => {
  const { user, logout } = useAuth();
  const { clearProfile } = useProfile();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    clearProfile();
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          {/* Izquierda: logo + link volver */}
          <div className="flex items-center gap-4">
            <Link to="/catalog" className="text-lg font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2">
              <img src="/favicon.svg" alt="Vault Games" className="w-6 h-6" />
              Vault Games
            </Link>
            {backTo && (
              <Link to={backTo} className="text-sm text-blue-600 dark:text-blue-400 hover:underline hidden sm:inline">
                ← {backLabel ?? 'Volver'}
              </Link>
            )}
          </div>

          {/* Derecha: acciones extra + botón hamburguesa */}
          <div className="flex items-center gap-3">
            {actions}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menú"
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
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
          {/* Email del usuario */}
          <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {user?.email}
          </div>

          <hr className="border-gray-200 dark:border-gray-700" />

          {/* Mi lista */}
          <Link
            to="/watchlist"
            onClick={() => setSidebarOpen(false)}
            className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Mi lista
          </Link>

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

          <hr className="border-gray-200 dark:border-gray-700" />

          {/* Toggle de tema */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            {isDark ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-amber-400" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
                Cambiar a modo claro
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-600 dark:text-gray-300" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
                Cambiar a modo oscuro
              </>
            )}
          </button>
        </nav>

        {/* Cerrar sesión al fondo */}
        <div className="px-6 py-5 border-t border-gray-200 dark:border-gray-700">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-3 py-2 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-800 transition-colors cursor-pointer"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
