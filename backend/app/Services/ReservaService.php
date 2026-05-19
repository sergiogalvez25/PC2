<?php
namespace App\Services;

use App\Models\Reserva;
use App\Models\Pista;
use Carbon\Carbon;


class ReservaService
{
    public function crearReserva(array $datos, $usuario){


        dd($datos);
        if(!$this->pistaDisponible(
            $datos['pista_id'], 
            $datos['fecha'], 
            $datos['hora_inicio'], 
            $datos['hora_fin'])) 
        {
            return false;
        }
        //aqui hay que pasarle el precio de la pista, no el id de la pista
        // buscamos la pista 
        $pista = Pista::findOrFail($datos['pista_id']);
        $precio = $this->calcularPrecio(
            $pista->precio, 
            $datos['hora_inicio'], 
            $datos['hora_fin']
        );
        $reserva = Reserva::create([
            'pista_id' => $datos['pista_id'],
            'usuario_id' => $usuario->id,
            'fecha' => $datos['fecha'],
            'hora_inicio' => $datos['hora_inicio'],
            'hora_fin' => $datos['hora_fin'],
            'estado' => $datos['estado'],
            'precio_total' => $precio,
        ]);

        return $reserva ->load(['pista','usuario']);
    }
    
        
 
    public function pistaDisponible($pista_id, $fecha, $hora_inicio, $hora_fin)
    {
        // solo buscar reservas confirmadas en ese dia y esa pista
        $reservas = Reserva::where('pista_id', $pista_id)
        
            ->where('fecha', $fecha)
            ->where('estado', 'confirmada')
            ->where(function ($query) use ($hora_inicio, $hora_fin) {

                // el inicio cae en una existente
                $query->whereBetween('hora_inicio', [$hora_inicio, $hora_fin])
                // el fin cae en una existente
                    ->orWhereBetween('hora_fin', [$hora_inicio, $hora_fin])
                // esta dentro de una existente
                    ->orWhere(function ($query) use ($hora_inicio, $hora_fin) {
                        $query->where('hora_inicio', '<=', $hora_inicio)
                            ->where('hora_fin', '>=', $hora_fin);
                    });
            })
            ->exists();

        return !$reservas;    // true si esta disponible, false si no
    }

    public function calcularPrecio($precio, $hora_inicio, $hora_fin)
    {
        $inicio = Carbon::createFromFormat('H:i', $hora_inicio);
        $fin = Carbon::createFromFormat('H:i', $hora_fin);
        $horas = $inicio->diffInMinutes($fin) / 60;
        $precio_total = $precio * $horas;
        return $precio_total;                       
    }
}