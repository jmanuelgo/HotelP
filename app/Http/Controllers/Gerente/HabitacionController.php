<?php

namespace App\Http\Controllers\Gerente;

use App\Http\Controllers\Controller;
use App\Models\Habitacion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class HabitacionController extends Controller
{
    public function index()
    {
        return Inertia::render('Gerente/Habitaciones/Index', [
            'habitaciones' => Habitacion::orderBy('numero')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Gerente/Habitaciones/Form');
    }

    public function store(Request $request)
    {
        $request->validate([
            'numero' => 'required|unique:habitaciones,numero',
            'tipo' => 'required|in:personal,doble,matrimonial',
            'precio_noche' => 'required|numeric|min:0',
            'estado' => 'required|in:disponible,ocupada,mantenimiento',
            'descripcion' => 'nullable|string',
        ]);

        Habitacion::create($request->all());

        return redirect()->route('gerente.habitaciones.index')
            ->with('success', 'Habitación creada correctamente.');
    }

    public function edit(Habitacion $habitacion)
    {
        return Inertia::render('Gerente/Habitaciones/Form', [
            'habitacion' => $habitacion,
        ]);
    }

    public function update(Request $request, Habitacion $habitacion)
    {
        $request->validate([
            'numero' => 'required|unique:habitaciones,numero,'.$habitacion->id,
            'tipo' => 'required|in:personal,doble,matrimonial',
            'precio_noche' => 'required|numeric|min:0',
            'estado' => 'required|in:disponible,ocupada,mantenimiento',
            'descripcion' => 'nullable|string',
            'imagen' => 'nullable|image|max:2048',
        ]);

        $datos = $request->except('imagen');

        if ($request->hasFile('imagen')) {
            if ($habitacion->imagen) {
                Storage::disk('public')->delete($habitacion->imagen);
            }
            $datos['imagen'] = $request->file('imagen')->store('habitaciones', 'public');
        }

        $habitacion->update($datos);

        return redirect()->route('gerente.habitaciones.index')
            ->with('success', 'Habitación actualizada.');
    }

    public function destroy(Habitacion $habitacion)
    {
        $habitacion->delete();

        return redirect()->route('gerente.habitaciones.index')
            ->with('success', 'Habitación eliminada.');
    }
}
