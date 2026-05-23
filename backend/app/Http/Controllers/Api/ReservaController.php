<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Models\Reserva;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReservaRequest;
use App\Services\ReservaService;
use App\Http\Resources\ReservaResource;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log; 
use App\Http\Requests\UpdateReservaRequest;
use Exception;

class ReservaController extends Controller
{



    protected $reservaService;
    public function __construct(ReservaService $reservaService)
    {
        $this->reservaService = $reservaService;
    }



    /**
     *   Calcula el id del usuario y muestra sus reservas
     */
    public function index(Request $request)
    {

       
        $id = $request->user()->id;

        $reservas = Reserva::where('usuario_id', $id)
        ->with(['pista', 'usuario'])
        ->get();
        return ReservaResource::collection($reservas);
    }

    /**
     * Valida los datos con el StoreReservaRequest y llama al servicio para crear la reserva
     */
    public function store(StoreReservaRequest $request)
    {
        Log::info('Usuario autenticado: ',['user' => $request->user()]);
        Log::info('Datos recibidos: ',['datos' => $request->all()]);
        Log::info('Datos validados: ',['datos' => $request->validated()]);
        try{
        $reserva = $this->reservaService->crearReserva($request->validated(), $request->user());
        return new ReservaResource($reserva);
    }catch(Exception $e){
        Log::error("Error al crear reserva: ",['error' => $e->getMessage(), 'trace' => $e->getTraceAsString()]);
        return response()->json([
            'message' => 'Error al crear la reserva',
            'error' => $e->getMessage(),
        ], 409); // el error es de la fecha mal formato
    }
    }

    /**
     * Solo saca una reserva por id
     */
    public function show(Reserva $reserva)
    {
        if($reserva->user_id !== Auth::user()->id){

            // Sacar el 403 (NO Permisos) o el 404 (Not found x seguridad)
            /**
            * return response()->json([
            *   'message' => 'No tienes permiso para ver esta reserva',
            * ], 403);
            */
        }
        $reserva->load(['pista', 'user']);
        return new ReservaResource($reserva);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateReservaRequest $request, Reserva $reserva)
    {
        if($reserva->user_id !== Auth::user()->id){
            return response()->json([
                'message' => 'No tienes permiso para actualizar esta reserva',
            ], 403);
        }
        if($reserva->estado !== 'cancelada'){
            return response()->json([
                'message' => 'No se puede actualizar una reserva cancelada',
            ], 403);
        }
        $reserva->update($request->validated());
        return new ReservaResource($reserva->load(['pista', 'user']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Reserva $reserva)
    {
        if($reserva->user_id !== Auth::user()->id){
            return response()->json([
                'message' => 'No tienes permiso para eliminar esta reserva',
            ], 403);
        }
        if($reserva->estado === 'cancelada'){
            return response()->json([
                'message' => 'No se puede eliminar una reserva cancelada',
            ], 403);
        }
        $reserva->update(['estado' => 'cancelada']);
        return response()->json([
            'message' => 'Reserva cancelada correctamente',
        ]);
    }
}
