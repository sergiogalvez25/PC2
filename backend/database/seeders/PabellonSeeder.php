<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Pabellon;

class PabellonSeeder extends Seeder
{
    /**
     * Creacion de los pabellones (A-D) con horarios de 08:00 a 20:00
     */
    public function run(): void
    {
        Pabellon::create([
            'nombre_pabellon' => 'Pabellon A',
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pabellon::create([
            'nombre_pabellon' => 'Pabellon B',
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pabellon::create([
            'nombre_pabellon' => 'Pabellon C',
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pabellon::create([
            'nombre_pabellon' => 'Pabellon D',
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
    }
}
