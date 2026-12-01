import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { createGame, deleteGame, getGames, updateGame } from '../api/game.api.js';
import GameForm from '../components/game/GameForm.jsx';

// En la tabla de administración se listan más juegos por página que en el catálogo.
const ADMIN_GAMES_LIMIT = 100;

const AdminPage = () => {
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');

  const fetchGames = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getGames({ limit: ADMIN_GAMES_LIMIT });
      setGames(data.games);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar el catálogo');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  const handleCreate = async (data) => {
    setActionError('');
    setIsSubmitting(true);
    try {
      await createGame(data);
      // Se navega al catálogo para que el nuevo juego se refleje de inmediato.
      navigate('/catalog');
    } catch (err) {
      setActionError(err.response?.data?.message || 'Error al crear el juego');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = async (data) => {
    setActionError('');
    setIsSubmitting(true);
    try {
      await updateGame(editingGame._id, data);
      // Se navega al catálogo para que los cambios se reflejen de inmediato.
      navigate('/catalog');
    } catch (err) {
      setActionError(err.response?.data?.message || 'Error al actualizar el juego');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (gameId) => {
    if (!window.confirm('¿Seguro que querés eliminar este juego?')) return;

    setActionError('');
    try {
      await deleteGame(gameId);
      // Se navega al catálogo para que el cambio se refleje de inmediato.
      navigate('/catalog');
    } catch (err) {
      setActionError(err.response?.data?.message || 'Error al eliminar el juego');
    }
  };

  const handleCancelEdit = () => {
    setEditingGame(null);
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Panel de administración</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Gestión del catálogo de videojuegos</p>
          </div>
          <Link to="/catalog" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            ← Volver al catálogo
          </Link>
        </div>

        {actionError && (
          <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {actionError}
          </div>
        )}

        {/* Formulario de creación o edición */}
        {showCreateForm ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">Nuevo juego</h2>
            <GameForm onSubmit={handleCreate} onCancel={() => setShowCreateForm(false)} isSubmitting={isSubmitting} />
          </div>
        ) : editingGame ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">Editando: {editingGame.titulo}</h2>
            <GameForm
              initialData={editingGame}
              onSubmit={handleEdit}
              onCancel={handleCancelEdit}
              isSubmitting={isSubmitting}
            />
          </div>
        ) : null}

        {/* Tabla de juegos */}
        {!showCreateForm && !editingGame && (
          <>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setEditingGame(null);
                  setShowCreateForm(true);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
              >
                + Crear juego
              </button>
            </div>

            {loading && <p className="text-center text-gray-500 dark:text-gray-400">Cargando juegos...</p>}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
                {error}
              </div>
            )}

            {!loading && !error && games.length === 0 && (
              <p className="text-center text-gray-400 dark:text-gray-500">No hay juegos en el catálogo.</p>
            )}

            {!loading && !error && games.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300">
                      <tr>
                        <th className="px-4 py-3 font-medium">Título</th>
                        <th className="px-4 py-3 font-medium">Género</th>
                        <th className="px-4 py-3 font-medium">Plataformas</th>
                        <th className="px-4 py-3 font-medium">Edad mín.</th>
                        <th className="px-4 py-3 font-medium">Año</th>
                        <th className="px-4 py-3 font-medium">Desarrolladora</th>
                        <th className="px-4 py-3 font-medium">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {games.map((game) => (
                        <tr key={game._id} className="text-gray-800 dark:text-gray-100">
                          <td className="px-4 py-3 font-medium">{game.titulo}</td>
                          <td className="px-4 py-3">{game.genero.join(', ')}</td>
                          <td className="px-4 py-3">{game.plataformas.join(', ')}</td>
                          <td className="px-4 py-3">{game.edadMinima > 0 ? `+${game.edadMinima}` : '0'}</td>
                          <td className="px-4 py-3">{game.anioLanzamiento}</td>
                          <td className="px-4 py-3">{game.desarrolladora}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setShowCreateForm(false);
                                  setEditingGame(game);
                                }}
                                className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                              >
                                Editar
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(game._id)}
                                className="px-3 py-1 text-xs bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors cursor-pointer"
                              >
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
