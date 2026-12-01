import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getGameById } from '../api/game.api.js';
import { addToWatchlist, getProfileById, removeFromWatchlist } from '../api/profile.api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useProfile } from '../context/ProfileContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const gameIdOf = (item) => {
  if (!item) return '';
  if (typeof item === 'string') return item;
  return String(item._id ?? '');
};

const GameDetailPage = ({ isPublic = false }) => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { activeProfile } = useProfile();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inWatchlist, setInWatchlist] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadGame = async () => {
      setLoading(true);
      setError('');
      setGame(null);

      try {
        const data = await getGameById(id);
        if (!cancelled) setGame(data);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Error al cargar el juego');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadGame();

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    const loadMembership = async () => {
      if (!activeProfile?._id) return;

      try {
        const profile = await getProfileById(activeProfile._id);
        if (cancelled) return;

        const saved = (profile.watchlist || []).some((item) => gameIdOf(item) === id);
        setInWatchlist(saved);
      } catch (err) {
        if (!cancelled) {
          setActionError(err.response?.data?.message || 'No se pudo consultar la lista del perfil');
        }
      }
    };

    loadMembership();

    return () => {
      cancelled = true;
    };
  }, [id, activeProfile?._id]);

  const handleToggleWatchlist = async () => {
    if (!activeProfile?._id || isUpdating) return;

    setActionError('');
    setIsUpdating(true);

    try {
      if (inWatchlist) {
        await removeFromWatchlist(activeProfile._id, id);
        setInWatchlist(false);
      } else {
        await addToWatchlist(activeProfile._id, id);
        setInWatchlist(true);
      }
    } catch (err) {
      setActionError(err.response?.data?.message || 'No se pudo actualizar la lista');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      {!isPublic && (
        <Navbar
          backTo="/catalog"
          backLabel="Catálogo"
          actions={
            <Link to="/watchlist" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              Mi lista
            </Link>
          }
        />
      )}

      <div className="max-w-4xl mx-auto px-6 py-6 flex flex-col gap-6">
        {isPublic && (
          <div className="flex items-center justify-between">
            <Link to="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              ← Volver al inicio
            </Link>
          </div>
        )}

        {loading && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden animate-pulse">
            <div className="h-72 bg-gray-200 dark:bg-gray-700" />
            <div className="p-6 flex flex-col gap-3">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              <div className="h-4 bg-gray-100 dark:bg-gray-700/60 rounded w-1/3" />
              <div className="h-20 bg-gray-100 dark:bg-gray-700/60 rounded" />
            </div>
          </div>
        )}

        {!loading && error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        {!loading && !error && game && (
          <article className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="h-72 bg-gray-200 dark:bg-gray-700">
              {game.portada ? (
                <img src={game.portada} alt={game.titulo} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
                  Sin imagen
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{game.titulo}</h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {game.desarrolladora} · {game.anioLanzamiento}
                  </p>
                </div>
                {game.edadMinima > 0 && (
                  <span className="mt-2 sm:mt-0 self-start bg-black/80 text-white text-xs px-2 py-1 rounded">
                    +{game.edadMinima}
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{game.descripcion}</p>

              <div className="flex flex-wrap gap-2">
                {game.genero.map((genre) => (
                  <span key={genre} className="text-xs bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">
                    {genre}
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400">{game.plataformas.join(' · ')}</p>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                {isAuthenticated && activeProfile ? (
                  <>
                    <button
                      type="button"
                      onClick={handleToggleWatchlist}
                      disabled={isUpdating}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
                        inWatchlist
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {isUpdating ? 'Guardando...' : inWatchlist ? 'En mi lista' : 'Guardar'}
                    </button>
                    {inWatchlist && !isUpdating && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">Tocá de nuevo para quitarlo de la lista.</p>
                    )}
                  </>
                ) : (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-md">
                    <p className="text-sm text-gray-700 dark:text-gray-200">
                      <Link to="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">Iniciá sesión</Link>
                      {' '}para guardar este juego en tu lista.
                    </p>
                  </div>
                )}
              </div>

              {actionError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
                  {actionError}
                </div>
              )}
            </div>
          </article>
        )}
      </div>
    </div>
  );
};

export default GameDetailPage;
