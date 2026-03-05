<?php

namespace App\Http\Responses;

use Illuminate\Support\Facades\Auth;
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;

class LoginResponse implements LoginResponseContract
{
    public function toResponse($request)
    {
        $user = Auth::user();

        if ($user->hasRole('gerente')) {
            return redirect('/gerente/dashboard');
        }

        if ($user->hasRole('recepcionista')) {
            return redirect('/recepcion/dashboard');
        }

        return redirect('/dashboard');
    }
}
