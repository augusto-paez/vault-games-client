export const GENRES = [
  'RPG', 'Acción', 'Aventura', 'Estrategia', 'Simulación',
  'Deportes', 'Terror', 'Plataformas', 'Puzzle', 'Shooter',
];

export const PLATFORMS = [
  'PC', 'PS4', 'PS5', 'Xbox One', 'Xbox Series', 'Nintendo Switch', 'Mobile',
];

const GameFilters = ({ filters, onFilterChange, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ [name]: value });
  };

  const hasActiveFilters = filters.search || filters.genre || filters.platform;

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:flex-wrap">
      {/* Búsqueda de texto */}
      <div className="flex-1 min-w-48">
        <label htmlFor="search" className="block text-xs font-medium text-gray-600 mb-1">
          Buscar
        </label>
        <input
          id="search"
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Título o descripción..."
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Filtro por género */}
      <div className="min-w-40">
        <label htmlFor="genre" className="block text-xs font-medium text-gray-600 mb-1">
          Género
        </label>
        <select
          id="genre"
          name="genre"
          value={filters.genre}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        >
          <option value="">Todos</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Filtro por plataforma */}
      <div className="min-w-44">
        <label htmlFor="platform" className="block text-xs font-medium text-gray-600 mb-1">
          Plataforma
        </label>
        <select
          id="platform"
          name="platform"
          value={filters.platform}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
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
          className="text-sm text-gray-500 hover:text-red-500 transition-colors px-2 py-2 self-end"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
};

export default GameFilters;
