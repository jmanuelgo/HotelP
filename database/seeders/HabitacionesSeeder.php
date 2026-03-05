<?php

namespace Database\Seeders;

use App\Models\Habitacion;
use Illuminate\Database\Seeder;

class HabitacionesSeeder extends Seeder
{
    public function run(): void
    {
        // Por si acaso, limpiamos la tabla primero (opcional)
        // Habitacion::truncate();

        // 11 habitaciones personales - 200 Bs/noche
        foreach (range(101, 111) as $num) {
            Habitacion::updateOrCreate(
                ['numero' => (string) $num],
                [
                    'tipo'         => 'personal',
                    'precio_noche' => 200,
                    'estado'       => 'disponible',
                    'descripcion'  => 'Habitación personal ideal para una persona, cómoda y equipada para una estadía corta.',
                    'imagen'       => null,
                ]
            );
        }

        // 5 habitaciones dobles - 280 Bs/noche
        foreach (range(201, 205) as $num) {
            Habitacion::updateOrCreate(
                ['numero' => (string) $num],
                [
                    'tipo'         => 'doble',
                    'precio_noche' => 280,
                    'estado'       => 'disponible',
                    'descripcion'  => 'Habitación doble cómoda, ideal para dos personas con todas las comodidades básicas.',
                    'imagen'       => null,
                ]
            );
        }

        // 5 habitaciones matrimoniales - 350 Bs/noche
        foreach (range(301, 305) as $num) {
            Habitacion::updateOrCreate(
                ['numero' => (string) $num],
                [
                    'tipo'         => 'matrimonial',
                    'precio_noche' => 350,
                    'estado'       => 'disponible',
                    'descripcion'  => 'Habitación matrimonial amplia, ideal para parejas, con cama grande y ambiente acogedor.',
                    'imagen'       => null,
                ]
            );
        }
    }
}
