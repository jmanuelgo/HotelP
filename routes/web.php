<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Laravel\Fortify\Features;
use App\Http\Controllers\Gerente\HabitacionController;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

// Punto de entrada post-login
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        $user = Auth::user();

        if ($user->hasRole('gerente')) {
            return redirect()->route('gerente.dashboard');
        }

        if ($user->hasRole('recepcionista')) {
            return redirect()->route('recepcion.dashboard');
        }

        return inertia('dashboard');
    })->name('dashboard');
});

// Rutas del gerente
Route::middleware(['auth', 'role:gerente'])->group(function () {
    Route::get('/gerente/dashboard', fn() => inertia('Gerente/Dashboard'))->name('gerente.dashboard');
    Route::resource('gerente/habitaciones', HabitacionController::class)
        ->names('gerente.habitaciones')
        ->parameters(['habitaciones' => 'habitacion']);
});

// Rutas del recepcionista
Route::middleware(['auth', 'role:recepcionista'])->group(function () {
    Route::get('/recepcion/dashboard', fn() => inertia('Recepcion/Dashboard'))->name('recepcion.dashboard');
});

// Rutas públicas (huésped)
Route::get('/habitaciones', fn() => inertia('Huesped/Habitaciones'))->name('huesped.habitaciones');
Route::get('/reservar', fn() => inertia('Huesped/Reservar'))->name('huesped.reservar');

require __DIR__.'/settings.php';
