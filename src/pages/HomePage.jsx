import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-20 flex flex-col items-center text-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <img src="/favicon.svg" alt="Vault Games" className="w-16 h-16 opacity-90" />
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 leading-tight">
            Tu colección de videojuegos, organizada.
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl">
            Vault Games es un catálogo personal donde podés explorar juegos, crear perfiles para cada miembro de tu familia y armar listas de lo que querés jugar.
          </p>
        </div>

        {/* Características */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center gap-3">
            <div className="text-3xl">🎮</div>
            <h2 className="font-semibold text-gray-800 dark:text-gray-100">Catálogo completo</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Explorá cientos de juegos con filtros por género, plataforma y edad.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center gap-3">
            <div className="text-3xl">👤</div>
            <h2 className="font-semibold text-gray-800 dark:text-gray-100">Perfiles por usuario</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Creá perfiles independientes para adultos y niños, cada uno con su propia lista.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center gap-3">
            <div className="text-3xl">📋</div>
            <h2 className="font-semibold text-gray-800 dark:text-gray-100">Watchlist personal</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Guardá los juegos que te interesan y accedé a tu lista cuando quieras.
            </p>
          </div>
        </div>

        {/* CTA */}
        {isAuthenticated ? (
          <Link
            to="/catalog"
            className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            Ir al catálogo
          </Link>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/register"
              className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
            >
              Crear cuenta
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-md font-medium border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Iniciar sesión
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
