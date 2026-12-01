import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { GENRES, PLATFORMS } from './GameFilters.jsx';

const GameForm = ({ initialData = null, onSubmit, onCancel, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      titulo: initialData?.titulo || '',
      descripcion: initialData?.descripcion || '',
      genero: initialData?.genero || [],
      plataformas: initialData?.plataformas || [],
      edadMinima: initialData?.edadMinima ?? 0,
      portada: initialData?.portada || '',
      anioLanzamiento: initialData?.anioLanzamiento ?? '',
      desarrolladora: initialData?.desarrolladora || '',
    },
  });

  // Sincroniza el formulario cuando se edita un juego existente.
  useEffect(() => {
    reset({
      titulo: initialData?.titulo || '',
      descripcion: initialData?.descripcion || '',
      genero: initialData?.genero || [],
      plataformas: initialData?.plataformas || [],
      edadMinima: initialData?.edadMinima ?? 0,
      portada: initialData?.portada || '',
      anioLanzamiento: initialData?.anioLanzamiento ?? '',
      desarrolladora: initialData?.desarrolladora || '',
    });
  }, [initialData, reset]);

  const handleSubmitData = (data) => {
    onSubmit({
      titulo: data.titulo?.trim(),
      descripcion: data.descripcion?.trim(),
      genero: data.genero,
      plataformas: data.plataformas,
      edadMinima: Number(data.edadMinima ?? 0),
      portada: data.portada?.trim(),
      anioLanzamiento: Number(data.anioLanzamiento),
      desarrolladora: data.desarrolladora?.trim(),
    });
  };

  const toggleCheckboxValue = (list, value, checked) => {
    const current = Array.isArray(list) ? list : [];
    const next = checked ? [...current, value] : current.filter((item) => item !== value);
    return next;
  };

  return (
    <form onSubmit={handleSubmit(handleSubmitData)} noValidate className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Título *</label>
        <input
          type="text"
          className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.titulo ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
          {...register('titulo', { required: 'El título es requerido' })}
        />
        {errors.titulo && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.titulo.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Descripción *</label>
        <textarea
          rows={3}
          className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.descripcion ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
          {...register('descripcion', { required: 'La descripción es requerida' })}
        />
        {errors.descripcion && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.descripcion.message}</p>}
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Géneros *</span>
        <Controller
          name="genero"
          control={control}
          rules={{
            validate: (value) => (Array.isArray(value) && value.length > 0) || 'Seleccioná al menos un género',
          }}
          render={({ field }) => (
            <div className="flex flex-wrap gap-3">
              {GENRES.map((g) => (
                <label key={g} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                  <input
                    type="checkbox"
                    className="accent-blue-600"
                    checked={field.value?.includes(g) || false}
                    onChange={(e) => field.onChange(toggleCheckboxValue(field.value, g, e.target.checked))}
                  />
                  {g}
                </label>
              ))}
            </div>
          )}
        />
        {errors.genero && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.genero.message}</p>}
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Plataformas *</span>
        <Controller
          name="plataformas"
          control={control}
          rules={{
            validate: (value) => (Array.isArray(value) && value.length > 0) || 'Seleccioná al menos una plataforma',
          }}
          render={({ field }) => (
            <div className="flex flex-wrap gap-3">
              {PLATFORMS.map((p) => (
                <label key={p} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                  <input
                    type="checkbox"
                    className="accent-blue-600"
                    checked={field.value?.includes(p) || false}
                    onChange={(e) => field.onChange(toggleCheckboxValue(field.value, p, e.target.checked))}
                  />
                  {p}
                </label>
              ))}
            </div>
          )}
        />
        {errors.plataformas && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.plataformas.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Edad mínima</label>
          <input
            type="number"
            min="0"
            className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.edadMinima ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            {...register('edadMinima', { valueAsNumber: true, min: { value: 0, message: 'La edad mínima no puede ser negativa' } })}
          />
          {errors.edadMinima && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.edadMinima.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Año de lanzamiento *</label>
          <input
            type="number"
            className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.anioLanzamiento ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            {...register('anioLanzamiento', {
              required: 'El año de lanzamiento es requerido',
              validate: (value) => {
                const year = Number(value);
                const isValid = value !== '' && value != null && !Number.isNaN(year);
                return isValid || 'El año de lanzamiento debe ser un número válido';
              },
            })}
          />
          {errors.anioLanzamiento && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.anioLanzamiento.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Desarrolladora *</label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.desarrolladora ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            {...register('desarrolladora', { required: 'La desarrolladora es requerida' })}
          />
          {errors.desarrolladora && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.desarrolladora.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Portada (URL) *</label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.portada ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            {...register('portada', { required: 'La portada es requerida' })}
          />
          {errors.portada && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.portada.message}</p>}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {isSubmitting ? 'Guardando...' : initialData ? 'Guardar cambios' : 'Crear juego'}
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

export default GameForm;
