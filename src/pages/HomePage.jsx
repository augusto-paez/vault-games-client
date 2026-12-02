import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <Navbar />

      {/* Hero full screen */}
      <section className="relative flex-1 min-h-[calc(100vh-64px)] overflow-hidden">
        <img
          src="/hero.jpg"
          alt="Vault Games hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-6 gap-10">
          {/* Título y descripción */}
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight max-w-2xl">
              Tu colección de videojuegos, organizada.
            </h1>
            <p className="text-lg text-gray-200 max-w-xl">
              Explorá el catálogo, creá perfiles para cada miembro de tu familia y armá listas de lo que querés jugar.
            </p>
            {!isAuthenticated && (
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <Link
                  to="/register"
                  className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
                >
                  Crear cuenta
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-3 bg-white/10 text-white rounded-md font-medium border border-white/30 hover:bg-white/20 transition-colors"
                >
                  Iniciar sesión
                </Link>
              </div>
            )}
          </div>

          {/* Tarjetas de características */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-5 flex flex-col gap-2 text-left">
              <h3 className="font-semibold text-white">Catálogo completo</h3>
              <p className="text-sm text-gray-300">
                Explorá cientos de juegos con filtros por género, plataforma y edad.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-5 flex flex-col gap-2 text-left">
              <h3 className="font-semibold text-white">Perfiles por usuario</h3>
              <p className="text-sm text-gray-300">
                Creá perfiles independientes para adultos y niños, cada uno con su propia lista.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-5 flex flex-col gap-2 text-left">
              <h3 className="font-semibold text-white">Watchlist personal</h3>
              <p className="text-sm text-gray-300">
                Guardá los juegos que te interesan y accedé a tu lista cuando quieras.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
