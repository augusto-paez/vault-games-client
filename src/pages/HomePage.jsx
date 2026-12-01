import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import useGames from '../hooks/useGames.js';
import GameCard from '../components/game/GameCard.jsx';
import GameFilters from '../components/game/GameFilters.jsx';
import GamePagination from '../components/game/GamePagination.jsx';

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const {
    games,
    loading,
    error,
    filters,
    page,
    totalPages,
    total,
    setPage,
    updateFilters,
    resetFilters,
  } = useGames(null);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      {/* Navbar */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-800 dark:text-gray-100">🎮 Vault Games</span>
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/profiles"
                className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Ir al catálogo
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  Iniciar sesión
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Contenido */}
      <main className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-6">
        {/* Encabezado */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Catálogo</h1>
          </div>
          {!loading && total > 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {total} {total === 1 ? 'juego' : 'juegos'}
            </p>
          )}
        </div>

        {/* Filtros */}
        <GameFilters
          filters={filters}
          onFilterChange={updateFilters}
          onReset={resetFilters}
        />

        {/* Estado de carga */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200 dark:bg-gray-700" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 dark:bg-gray-700/60 rounded w-1/4" />
                  <div className="h-3 bg-gray-100 dark:bg-gray-700/60 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Sin resultados */}
        {!loading && !error && games.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400">No se encontraron juegos con los filtros aplicados.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        )}

        {/* Grilla de juegos */}
        {!loading && !error && games.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {games.map((game) => (
                <GameCard key={game._id} game={game} isPublic />
              ))}
            </div>

            <GamePagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}

        {/* CTA para usuarios no autenticados */}
        {!isAuthenticated && !loading && games.length > 0 && (
          <div className="mt-2 p-6 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-lg text-center">
            <p className="text-gray-700 dark:text-gray-200 font-medium mb-3">
              ¿Querés guardar juegos en tu lista?
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                to="/register"
                className="px-5 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Crear cuenta
              </Link>
              <Link
                to="/login"
                className="px-5 py-2 rounded-md text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
