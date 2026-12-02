import { useCallback, useEffect, useState } from 'react';
import { getGames } from '../api/game.api.js';

const DEFAULT_FILTERS = {
  search: '',
  genre: '',
  platform: '',
};

const useGames = (activeProfile) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // filters: estado del formulario (lo que el usuario está escribiendo/seleccionando)
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // appliedFilters: lo que realmente dispara el fetch (se actualiza al confirmar búsqueda)
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchGames = useCallback(async () => {
    setLoading(true);
    setError('');

    const params = { page, limit: 12 };

    if (appliedFilters.search.trim()) params.search = appliedFilters.search.trim();
    if (appliedFilters.genre) params.genre = appliedFilters.genre;
    if (appliedFilters.platform) params.platform = appliedFilters.platform;

    if (activeProfile?.tipo === 'niño') {
      params.maxAge = activeProfile.edad;
    }

    try {
      const data = await getGames(params);
      setGames(data.games);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar el catálogo');
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, page, activeProfile]);

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  // Actualiza el formulario; los selects (genre, platform) se aplican de inmediato.
  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));

    // Si el cambio no incluye 'search', se aplica directo (selects)
    if (!('search' in newFilters)) {
      setAppliedFilters((prev) => ({ ...prev, ...newFilters }));
      setPage(1);
    }
  };

  // Confirma la búsqueda de texto (llamado por el botón o Enter)
  const applySearch = () => {
    setAppliedFilters((prev) => ({ ...prev, search: filters.search }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  return {
    games,
    loading,
    error,
    filters,
    page,
    totalPages,
    total,
    setPage,
    updateFilters,
    applySearch,
    resetFilters,
  };
};

export default useGames;
