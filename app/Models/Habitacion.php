<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Habitacion extends Model
{
    //
    use SoftDeletes;
    protected $table = 'habitaciones';
    protected $fillable = [
        'numero',
        'imagen',
        'tipo',
        'precio_noche',
        'estado',
        'descripcion',
    ];
}
