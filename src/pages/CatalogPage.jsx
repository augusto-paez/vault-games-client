import { Link } from 'react-router';
import { useProfile } from '../context/ProfileContext.jsx';
import useGames from '../hooks/useGames.js';
import GameCard from '../components/game/GameCard.jsx';
import GameFilters from '../components/game/GameFilters.jsx';
import GamePagination from '../components/game/GamePagination.jsx';

const CatalogPage = () => {
  const { activeProfile } = useProfile();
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
  } = useGames(activeProfile);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">

        {/* Encabezado */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Catálogo</h1>
            {activeProfile?.tipo === 'niño' && (
              <p className="text-xs text-amber-600 mt-0.5">
                Mostrando juegos aptos para {activeProfile.nombre} ({activeProfile.edad} años)
              </p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Link to="/watchlist" className="text-sm text-blue-600 hover:underline">
              Mi lista
            </Link>
            {!loading && total > 0 && (
              <p className="text-sm text-gray-500">
                {total} {total === 1 ? 'juego' : 'juegos'}
              </p>
            )}
          </div>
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
              <div key={i} className="bg-white rounded-lg shadow overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="p-4 bg-red-50 border border-red-300 rounded-md text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Sin resultados */}
        {!loading && !error && games.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">No se encontraron juegos con los filtros aplicados.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm text-blue-600 hover:underline"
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
                <GameCard key={game._id} game={game} />
              ))}
            </div>

            <GamePagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default CatalogPage;
