import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getProfileById, removeFromWatchlist } from '../api/profile.api.js';
import { useProfile } from '../context/ProfileContext.jsx';

const WatchlistPage = () => {
  const { activeProfile } = useProfile();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [removingId, setRemovingId] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadWatchlist = async () => {
      setLoading(true);
      setError('');
      setActionError('');

      try {
        const profile = await getProfileById(activeProfile._id);
        if (cancelled) return;

        const savedGames = (profile.watchlist || []).filter((game) => game && game._id);
        setGames(savedGames);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Error al cargar la lista');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadWatchlist();

    return () => {
      cancelled = true;
    };
  }, [activeProfile?._id]);

  const handleRemove = async (gameId) => {
    if (removingId) return;

    setActionError('');
    setRemovingId(gameId);

    try {
      await removeFromWatchlist(activeProfile._id, gameId);
      setGames((current) => current.filter((game) => game._id !== gameId));
    } catch (err) {
      setActionError(err.response?.data?.message || 'No se pudo quitar el juego');
    } finally {
      setRemovingId('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Mi lista</h1>
            {activeProfile?.nombre && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Perfil: {activeProfile.nombre}</p>
            )}
          </div>
          <Link to="/catalog" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            ← Volver al catálogo
          </Link>
        </div>

        {actionError && (
          <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {actionError}
          </div>
        )}

        {loading && <p className="text-center text-gray-500 dark:text-gray-400">Cargando lista...</p>}

        {!loading && error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        {!loading && !error && games.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400">Este perfil todavía no tiene juegos guardados.</p>
            <Link to="/catalog" className="inline-block mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline">
              Explorar el catálogo
            </Link>
          </div>
        )}

        {!loading && !error && games.length > 0 && (
          <ul className="flex flex-col gap-3">
            {games.map((game) => (
              <li key={game._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex gap-4 items-center">
                <Link to={`/games/${game._id}`} className="w-16 h-20 shrink-0 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
                  {game.portada ? (
                    <img src={game.portada} alt="" className="w-full h-full object-cover" />
                  ) : null}
                </Link>

                <div className="flex-1 min-w-0">
                  <Link to={`/games/${game._id}`} className="font-semibold text-gray-800 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400">
                    {game.titulo}
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{game.plataformas.join(' · ')}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(game._id)}
                  disabled={removingId === game._id}
                  className="text-sm text-red-600 dark:text-red-400 hover:underline disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {removingId === game._id ? 'Quitando...' : 'Quitar'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default WatchlistPage;
