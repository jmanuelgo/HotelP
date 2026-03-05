import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';

interface Habitacion {
    id: number;
    imagen: string | null;
    numero: string;
    tipo: string;
    precio_noche: number;
    estado: string;
}

export default function Index({ habitaciones }: { habitaciones: Habitacion[] }) {
    const eliminar = (id: number) => {
        if (confirm('¿Eliminar habitación?')) {
            router.delete(`/gerente/habitaciones/${id}`);
        }
    };

    const badgeEstado = (estado: string) => {
        const clases: Record<string, string> = {
            disponible:    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            ocupada:       'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
            mantenimiento: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
        };
        return clases[estado] ?? 'bg-gray-100 text-gray-800';
    };

    return (
        <AppLayout>
            <Head title="Habitaciones" />
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Habitaciones</h1>
                    <Link
                        href="/gerente/habitaciones/create"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                        + Nueva Habitación
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 uppercase text-xs">
                            <tr>
                                <th className="px-4 py-3 text-left">Número</th>
                                <th className="px-4 py-3 text-left">Tipo</th>
                                <th className="px-4 py-3 text-left">Precio/noche</th>
                                <th className="px-4 py-3 text-left">Estado</th>
                                <th className="px-4 py-3 text-left">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {habitaciones.map(h => (
                                <tr key={h.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                    <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">{h.numero}</td>
                                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300 capitalize">{h.tipo}</td>
                                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{h.precio_noche} Bs</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${badgeEstado(h.estado)}`}>
                                            {h.estado}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 space-x-3">
                                        <Link
                                            href={`/gerente/habitaciones/${h.id}/edit`}
                                            className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => eliminar(h.id)}
                                            className="text-red-600 dark:text-red-400 hover:underline text-sm"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
