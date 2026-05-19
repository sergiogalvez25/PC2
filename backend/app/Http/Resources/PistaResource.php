<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PistaResource extends JsonResource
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
            'nombre_pista' => $this->nombre_pista,
            'tipo_pista' => $this->tipo_pista,
            'capacidad' => $this->capacidad,
            'precio' => $this->precio,
            'cubierta' => $this->cubierta,
            'iluminacion' => $this->iluminacion,
            'operativa' => $this->operativa,
            'hora_apertura' => $this->hora_apertura,
            'hora_cierre' => $this->hora_cierre,
            'pabellon'=> new PabellonResource($this->whenLoaded('pabellon')),
        ];
    }
}
