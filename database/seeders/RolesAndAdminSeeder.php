<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class RolesAndAdminSeeder extends Seeder
{
    public function run(): void
    {
        Role::firstOrCreate(['name' => 'gerente']);
        Role::firstOrCreate(['name' => 'recepcionista']);

        $gerente = User::firstOrCreate(
            ['email' => 'gerente@hotel.com'],
            [
                'name'     => 'Gerente',
                'password' => Hash::make('password123'),
            ]
        );

        $gerente->assignRole('gerente');
    }
}

