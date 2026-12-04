import { Link, useNavigate } from 'react-router';
import { useProfile } from '../context/ProfileContext.jsx';
import useProfiles from '../hooks/useProfiles.js';
import Navbar from '../components/layout/Navbar.jsx';

const ProfileSelectorPage = () => {
  const { profiles, loading, error } = useProfiles();
  const { selectProfile } = useProfile();
  const navigate = useNavigate();

  const handleSelect = (profile) => {
    selectProfile(profile);
    navigate('/catalog');
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">¿Quién está jugando?</h1>
          <Link
            to="/profiles/manage"
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Administrar perfiles
          </Link>
        </div>

        {loading && (
          <p className="text-center text-gray-500 dark:text-gray-400">Cargando perfiles...</p>
        )}

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        {!loading && !error && profiles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 mb-4">No tenés perfiles creados todavía.</p>
            <Link
              to="/profiles/manage"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
            >
              Crear primer perfil
            </Link>
          </div>
        )}

        {!loading && profiles.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {profiles.map((profile) => (
              <button
                key={profile._id}
                onClick={() => handleSelect(profile)}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center gap-3 hover:shadow-md hover:ring-2 hover:ring-blue-400 transition-all cursor-pointer"
              >
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center overflow-hidden">
                  {profile.avatar ? (
                    <img src={profile.avatar} alt={profile.nombre} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                      {profile.nombre.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="text-center">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{profile.nombre}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{profile.edad >= 18 ? 'Adulto' : 'Niño'} · {profile.edad} años</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSelectorPage;
