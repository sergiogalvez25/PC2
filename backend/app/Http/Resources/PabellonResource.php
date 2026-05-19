<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PabellonResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return[
            'id' => $this->id,
            'nombre_pabellon' => $this->nombre_pabellon,
            'hora_apertura' => $this->hora_apertura,
            'hora_cierre' => $this->hora_cierre,

            // meter aqui las pistas con el resource de las pistas para que lo coja como lo queremos
            'pistas' => PistaResource::collection($this->whenLoaded('pistas')),
        ];
    }
}
