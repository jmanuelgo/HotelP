import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

export default function GerenteDashboard() {
    return (
        <AppLayout>
            <Head title="Gerente" />
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                    Panel del Gerente
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        href="/gerente/habitaciones"
                        className="block p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow hover:shadow-md transition"
                    >
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">🛏 Habitaciones</h2>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Crear, editar y gestionar habitaciones.</p>
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
