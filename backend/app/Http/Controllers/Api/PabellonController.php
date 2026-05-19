<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Pabellon;
use App\Http\Resources\PabellonResource;
use Carbon\Carbon;
use App\Services\ReservaService;
use App\Http\Resources\PistaResource;

class PabellonController extends Controller
{
    
    public function __construct(private ReservaService $reservaService)
    {}
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pabellones = Pabellon::with('pistas')->get();
        return PabellonResource::collection($pabellones);
    }

    public function disponibilidad(Pabellon $pabellon, Request $request)
    {
        $request->validate([
            'fecha' => 'required|date',
            'hora'  => 'required|date_format:H:i',
        ]);

        $fecha   = $request->fecha;
        $hora    = $request->hora;
        $horaFin = Carbon::createFromFormat('H:i', $hora)
                         ->addHour()
                         ->format('H:i');

        // ✅ Reutilizamos pistaDisponible() del ReservaService
        $pistasDisponibles = $pabellon->pistas()
            ->where('operativa', true)
            ->get()
            ->filter(function($pista) use ($fecha, $hora, $horaFin) {
                return $this->reservaService->pistaDisponible(
                    $pista->id,
                    $fecha,
                    $hora,
                    $horaFin
                );
            });

        return PistaResource::collection($pistasDisponibles);
    }







    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Pabellon $pabellon)
    {
        $pabellon->load('pistas');
        return new PabellonResource($pabellon);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
