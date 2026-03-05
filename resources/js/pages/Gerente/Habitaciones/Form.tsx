import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { router } from '@inertiajs/react';

interface Habitacion {
    id?: number;
    numero: string;
    tipo: string;
    precio_noche: number | string;
    estado: string;
    descripcion: string;
    imagen?: string;
}


// ✅ Props correctamente tipadas
interface Props {
    habitacion?: Habitacion;
}

export default function Form({ habitacion }: Props) {


    const { data, setData, post, errors, processing } = useForm({
        numero:       habitacion?.numero                              ?? '',
        tipo:         habitacion?.tipo                               ?? 'personal',
        precio_noche: habitacion?.precio_noche ? String(habitacion.precio_noche) : '',
        estado:       habitacion?.estado                             ?? 'disponible',
        descripcion:  habitacion?.descripcion                        ?? '',
        imagen:       null as File | null,
    });


    const [preview, setPreview] = useState<string | null>(
        habitacion?.imagen ? `/storage/${habitacion.imagen}` : null
    );

    const handleImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData('imagen', file);
        if (file) setPreview(URL.createObjectURL(file));
    };

    const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (habitacion?.id) {
        // EDITAR: enviar como PUT con FormData
        router.post(`/gerente/habitaciones/${habitacion.id}`, data, {
            forceFormData: true,
            onError: () => {},
            onSuccess: () => {},
            headers: {
                'X-HTTP-Method-Override': 'PUT',
            },
        });
    } else {
        // CREAR: POST normal con FormData
        router.post('/gerente/habitaciones', data, {
            forceFormData: true,
        });
    }
};

    const inputClass  = "w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500";
    const labelClass  = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
    const errorClass  = "text-red-500 dark:text-red-400 text-xs mt-1";

    return (
        <AppLayout>
            <Head title={habitacion ? 'Editar Habitación' : 'Nueva Habitación'} />
            <div className="p-6 max-w-lg">
                <div className="flex items-center gap-3 mb-6">
                    <Link href="/gerente/habitaciones"
                        className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white text-sm">
                        ← Volver
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {habitacion ? 'Editar Habitación' : 'Nueva Habitación'}
                    </h1>
                </div>

                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                    <form onSubmit={submit} className="space-y-4">

                        <div>
                            <label className={labelClass}>Número</label>
                            <input value={data.numero}
                                onChange={e => setData('numero', e.target.value)}
                                className={inputClass} placeholder="Ej: 101" />
                            {errors.numero && <p className={errorClass}>{errors.numero}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Tipo</label>
                            <select value={data.tipo}
                                onChange={e => setData('tipo', e.target.value)}
                                className={inputClass}>
                                <option value="personal">Personal</option>
                                <option value="doble">Doble</option>
                                <option value="matrimonial">Matrimonial</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Precio por noche (Bs)</label>
                            <input type="number" value={data.precio_noche}
                                onChange={e => setData('precio_noche', e.target.value)}
                                className={inputClass} placeholder="Ej: 200" />
                            {errors.precio_noche && <p className={errorClass}>{errors.precio_noche}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Estado</label>
                            <select value={data.estado}
                                onChange={e => setData('estado', e.target.value)}
                                className={inputClass}>
                                <option value="disponible">Disponible</option>
                                <option value="ocupada">Ocupada</option>
                                <option value="mantenimiento">Mantenimiento</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Descripción (opcional)</label>
                            <textarea value={data.descripcion}
                                onChange={e => setData('descripcion', e.target.value)}
                                className={inputClass} rows={3} />
                        </div>

                        <div>
                            <label className={labelClass}>Imagen</label>
                            {preview && (
                                <img src={preview} alt="preview"
                                    className="w-full h-40 object-cover rounded-lg mb-2 border border-gray-300 dark:border-gray-600" />
                            )}
                            <input type="file" accept="image/*"
                                onChange={handleImagen}
                                className="w-full text-sm text-gray-500 dark:text-gray-400
                                    file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0
                                    file:bg-blue-600 file:text-white file:cursor-pointer hover:file:bg-blue-700" />
                            {errors.imagen && <p className={errorClass}>{errors.imagen}</p>}
                        </div>

                        <button type="submit" disabled={processing}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2 rounded-lg transition">
                            {processing ? 'Guardando...' : (habitacion ? 'Actualizar' : 'Crear Habitación')}
                        </button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
