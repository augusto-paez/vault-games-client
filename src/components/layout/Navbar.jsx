import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import { useProfile } from '../../context/ProfileContext.jsx';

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
  const navigate = useNavigate();

  const handleLogout = () => {
    clearProfile();
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Izquierda: logo + link volver */}
        <div className="flex items-center gap-4">
          <Link to="/catalog" className="text-lg font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            🎮 Vault Games
          </Link>
          {backTo && (
            <Link to={backTo} className="text-sm text-blue-600 dark:text-blue-400 hover:underline hidden sm:inline">
              ← {backLabel ?? 'Volver'}
            </Link>
          )}
        </div>

        {/* Derecha: acciones extra + usuario + cerrar sesión */}
        <div className="flex items-center gap-3">
          {actions}
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors hidden sm:inline"
            >
              Admin
            </Link>
          )}
          <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:inline">
            {user?.email}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-800 transition-colors cursor-pointer"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
