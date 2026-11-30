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
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchGames = useCallback(async () => {
    setLoading(true);
    setError('');

    const params = { page, limit: 12 };

    if (filters.search.trim()) params.search = filters.search.trim();
    if (filters.genre) params.genre = filters.genre;
    if (filters.platform) params.platform = filters.platform;

    // El filtro de edad solo aplica cuando el perfil activo es de tipo niño.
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
  }, [filters, page, activeProfile]);

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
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
    resetFilters,
  };
};

export default useGames;
