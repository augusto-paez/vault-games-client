export const GENRES = [
  'RPG', 'Acción', 'Aventura', 'Estrategia', 'Simulación',
  'Deportes', 'Terror', 'Plataformas', 'Puzzle', 'Shooter',
];

export const PLATFORMS = [
  'PC', 'PS4', 'PS5', 'Xbox One', 'Xbox Series', 'Nintendo Switch', 'Mobile',
];

const GameFilters = ({ filters, onFilterChange, onSearch, onReset }) => {
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ [name]: value });
  };

  const handleSearchChange = (e) => {
    onFilterChange({ search: e.target.value });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch();
  };

  const hasActiveFilters = filters.search || filters.genre || filters.platform;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:flex-wrap">
      {/* Búsqueda de texto */}
      <div className="flex-1 min-w-48">
        <label htmlFor="search" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
          Buscar
        </label>
        <div className="flex gap-2">
          <input
            id="search"
            type="text"
            name="search"
            value={filters.search}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
            placeholder="Título o descripción..."
            className="flex-1 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="button"
            onClick={onSearch}
            className="px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
            aria-label="Buscar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7 7 0 1 0 6.65 6.65a7 7 0 0 0 9.9 9.9z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Filtro por género */}
      <div className="min-w-40">
        <label htmlFor="genre" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
          Género
        </label>
        <select
          id="genre"
          name="genre"
          value={filters.genre}
          onChange={handleSelectChange}
          className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Todos</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Filtro por plataforma */}
      <div className="min-w-44">
        <label htmlFor="platform" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
          Plataforma
        </label>
        <select
          id="platform"
          name="platform"
          value={filters.platform}
          onChange={handleSelectChange}
          className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Todas</option>
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      {/* Botón de reset */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors px-2 py-2 self-end cursor-pointer"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
};

export default GameFilters;
