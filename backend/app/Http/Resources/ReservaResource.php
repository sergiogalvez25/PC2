<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;
class ReservaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'fecha' => $this->fecha ? $this->fecha->format('d/m/Y') : null,
            'hora_inicio' => $this->hora_inicio ? Carbon::parse($this->hora_inicio)->format('H:i') : null,

            'hora_fin' => $this->hora_fin ? Carbon::parse($this->hora_fin)->format('H:i') : null,
            'estado' => $this->estado,
            'precio' => $this->precio,

            // mirar esto para que lo saque como un resource de user y de pista
            // 'usuario_id' => $this->usuario_id,
            // 'pista_id' => $this->pista_id,
        ];
    }
}
