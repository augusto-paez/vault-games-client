import { Link } from 'react-router';

const GameCard = ({ game, isPublic = false }) => {
  const { _id, titulo, portada, genero, plataformas, edadMinima, anioLanzamiento } = game;
  const to = isPublic ? `/games/public/${_id}` : `/games/${_id}`;

  return (
    <Link
      to={to}
      className="group bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden flex flex-col hover:shadow-md hover:ring-2 hover:ring-blue-400 transition-all"
    >
      {/* Imagen de portada */}
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        {portada ? (
          <img
            src={portada}
            alt={titulo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
            Sin imagen
          </div>
        )}
        {/* Badge de edad mínima */}
        {edadMinima > 0 && (
          <span className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
            +{edadMinima}
          </span>
        )}
      </div>

      {/* Información */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 leading-tight line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {titulo}
        </h3>

        <p className="text-xs text-gray-500 dark:text-gray-400">{anioLanzamiento}</p>

        {/* Géneros */}
        <div className="flex flex-wrap gap-1 mt-auto pt-2">
          {genero.slice(0, 2).map((g) => (
            <span
              key={g}
              className="text-xs bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full"
            >
              {g}
            </span>
          ))}
          {genero.length > 2 && (
            <span className="text-xs text-gray-400 dark:text-gray-500">+{genero.length - 2}</span>
          )}
        </div>

        {/* Plataformas */}
        <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
          {plataformas.join(' · ')}
        </p>
      </div>
    </Link>
  );
};

export default GameCard;
