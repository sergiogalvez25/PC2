<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Pabellon;
use App\Models\Pista;

class PistaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pabellonA= Pabellon::where('nombre_pabellon', 'Pabellon A')->first();
        $pabellonB= Pabellon::where('nombre_pabellon', 'Pabellon B')->first();
        $pabellonC= Pabellon::where('nombre_pabellon', 'Pabellon C')->first();
        $pabellonD= Pabellon::where('nombre_pabellon', 'Pabellon D')->first();

        // Creacion Pistas Pabellon A (1-4) Cubiertas y de Moqueta 9€/h
        // tipos de pista: Cesped, Cristal o Moqueta

        Pista::create([
            'nombre_pista' => 'Pista A1',
            'pabellon_id' => $pabellonA->id,
            'tipo_pista' => 'moqueta',
            'capacidad' => 4,
            'precio' => 9.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista A2',
            'pabellon_id' => $pabellonA->id,
            'tipo_pista' => 'moqueta',
            'capacidad' => 4,
            'precio' => 9.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista A3',
            'pabellon_id' => $pabellonA->id,
            'tipo_pista' => 'moqueta',
            'capacidad' => 4,
            'precio' => 9.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista A4',
            'pabellon_id' => $pabellonA->id,
            'tipo_pista' => 'moqueta',
            'capacidad' => 4,
            'precio' => 9.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);


        // Creacion Pistas Pabellon B (1-4) Cubiertas y de Cristal 12€/h
        // tipos de pista: Cesped, Cristal o Moqueta
        Pista::create([
            'nombre_pista' => 'Pista B1',
            'pabellon_id' => $pabellonB->id,
            'tipo_pista' => 'cristal',
            'capacidad' => 4,
            'precio' => 12.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista B2',
            'pabellon_id' => $pabellonB->id,
            'tipo_pista' => 'cristal',
            'capacidad' => 4,
            'precio' => 12.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista B3',
            'pabellon_id' => $pabellonB->id,
            'tipo_pista' => 'cristal',
            'capacidad' => 4,
            'precio' => 12.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista B4',
            'pabellon_id' => $pabellonB->id,
            'tipo_pista' => 'cristal',
            'capacidad' => 4,
            'precio' => 12.00,
            'cubierta' => true,
            'iluminacion' => true,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);

        
        // Pistas Pabellon C (1-3) Exteriores y de Cesped 8€/h
        // tipos de pista: Cesped, Cristal o Moqueta
        Pista::create([
            'nombre_pista' => 'Pista C1',
            'pabellon_id' => $pabellonC->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista C2',
            'pabellon_id' => $pabellonC->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista C3',
            'pabellon_id' => $pabellonC->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista C4',
            'pabellon_id' => $pabellonC->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);

        // Pistas Pabellon D (1-4) Exteriores y de Cesped 8€/h
        // tipos de pista: Cesped, Cristal o Moqueta
        Pista::create([
            'nombre_pista' => 'Pista D1',
            'pabellon_id' => $pabellonD->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista D2',
            'pabellon_id' => $pabellonD->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista D3',
            'pabellon_id' => $pabellonD->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);
        Pista::create([
            'nombre_pista' => 'Pista D4',
            'pabellon_id' => $pabellonD->id,
            'tipo_pista' => 'cesped',
            'capacidad' => 4,
            'precio' => 8.00,
            'cubierta' => false,
            'iluminacion' => false,
            'operativa' => true,
            'hora_apertura' => '08:00',
            'hora_cierre' => '20:00',
        ]);


    }
}
