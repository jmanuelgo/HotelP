import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function RecepcionDashboard() {
    return (
        <AppLayout>
            <Head title="Recepción" />
            <div className="p-6">
                <h1 className="text-2xl font-bold">Panel de Recepción</h1>
            </div>
        </AppLayout>
    );
}
