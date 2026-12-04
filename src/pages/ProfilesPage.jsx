import { useState } from 'react';
import ProfileForm from '../components/profile/ProfileForm.jsx';
import useProfiles from '../hooks/useProfiles.js';
import Navbar from '../components/layout/Navbar.jsx';
import { useProfile } from '../context/ProfileContext.jsx';

const ProfilesPage = () => {
  const { profiles, loading, error, addProfile, editProfile, removeProfile } = useProfiles();
  const { activeProfile, selectProfile, clearProfile } = useProfile();
  const [editingProfile, setEditingProfile] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');

  const handleCreate = async (data) => {
    setActionError('');
    setIsSubmitting(true);
    try {
      await addProfile(data);
      setShowCreateForm(false);
    } catch (err) {
      setActionError(err.response?.data?.message || 'Error al crear el perfil');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = async (data) => {
    setActionError('');
    setIsSubmitting(true);
    try {
      const updated = await editProfile(editingProfile._id, data);
      // Si el perfil editado es el activo, sincronizar el contexto con los nuevos datos.
      if (activeProfile?._id === editingProfile._id) {
        selectProfile(updated);
      }
      setEditingProfile(null);
    } catch (err) {
      setActionError(err.response?.data?.message || 'Error al editar el perfil');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (profileId) => {
    if (!window.confirm('¿Seguro que querés eliminar este perfil?')) return;
    setActionError('');
    try {
      await removeProfile(profileId);
      // Si se eliminó el perfil activo, limpiar el contexto.
      if (activeProfile?._id === profileId) {
        clearProfile();
      }
      if (editingProfile?._id === profileId) setEditingProfile(null);
    } catch (err) {
      setActionError(err.response?.data?.message || 'Error al eliminar el perfil');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Mis perfiles</h1>
        </div>

        {actionError && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">
            {actionError}
          </div>
        )}

        {/* Formulario de creación */}
        {showCreateForm ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">Nuevo perfil</h2>
            <ProfileForm
              onSubmit={handleCreate}
              onCancel={() => setShowCreateForm(false)}
              isSubmitting={isSubmitting}
            />
          </div>
        ) : (
          <button
            onClick={() => { setShowCreateForm(true); setEditingProfile(null); }}
            className="w-full mb-6 py-2 border-2 border-dashed border-blue-300 dark:border-blue-700 rounded-lg text-sm text-blue-600 dark:text-blue-400 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors cursor-pointer"
          >
            + Agregar nuevo perfil
          </button>
        )}

        {/* Lista de perfiles */}
        {loading && <p className="text-center text-gray-500 dark:text-gray-400">Cargando perfiles...</p>}

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 rounded-md text-sm text-red-600 dark:text-red-300">{error}</div>
        )}

        {!loading && profiles.length === 0 && !showCreateForm && (
          <p className="text-center text-gray-400 dark:text-gray-500">No hay perfiles creados.</p>
        )}

        <div className="space-y-4">
          {profiles.map((profile) => (
            <div key={profile._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              {editingProfile?._id === profile._id ? (
                <>
                  <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-3">Editando: {profile.nombre}</h2>
                  <ProfileForm
                    initialData={profile}
                    onSubmit={handleEdit}
                    onCancel={() => setEditingProfile(null)}
                    isSubmitting={isSubmitting}
                  />
                </>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center overflow-hidden shrink-0">
                      {profile.avatar ? (
                        <img src={profile.avatar} alt={profile.nombre} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-300">
                          {profile.nombre.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">{profile.nombre}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{profile.edad >= 18 ? 'Adulto' : 'Niño'} · {profile.edad} años</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingProfile(profile); setShowCreateForm(false); }}
                      className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(profile._id)}
                      className="px-3 py-1 text-xs bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors cursor-pointer"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilesPage;
