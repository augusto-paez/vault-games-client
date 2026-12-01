import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const TIPOS = ['adulto', 'niño'];

const ProfileForm = ({ initialData = null, onSubmit, onCancel, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: initialData?.nombre || '',
      edad: initialData?.edad || '',
      tipo: initialData?.tipo || 'adulto',
      avatar: initialData?.avatar || '',
    },
  });

  // Sincroniza el formulario si cambia el perfil a editar.
  useEffect(() => {
    reset({
      nombre: initialData?.nombre || '',
      edad: initialData?.edad || '',
      tipo: initialData?.tipo || 'adulto',
      avatar: initialData?.avatar || '',
    });
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Nombre *</label>
        <input
          type="text"
          className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.nombre ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
          {...register('nombre', {
            required: 'El nombre es requerido',
            minLength: { value: 2, message: 'Mínimo 2 caracteres' },
          })}
        />
        {errors.nombre && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.nombre.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Edad *</label>
        <input
          type="number"
          min="1"
          className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.edad ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
          {...register('edad', {
            required: 'La edad es requerida',
            min: { value: 1, message: 'La edad mínima es 1' },
            valueAsNumber: true,
          })}
        />
        {errors.edad && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.edad.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Tipo *</label>
        <select
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('tipo', { required: 'El tipo es requerido' })}
        >
          {TIPOS.map((t) => (
            <option key={t} value={t}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
        {errors.tipo && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.tipo.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">URL de avatar (opcional)</label>
        <input
          type="text"
          placeholder="https://..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('avatar')}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {isSubmitting ? 'Guardando...' : initialData ? 'Guardar cambios' : 'Crear perfil'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-pointer"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default ProfileForm;
