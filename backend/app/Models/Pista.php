<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pista extends Model
{
    use HasFactory;

    protected $table = 'pista';
    protected $primaryKey = 'id';
    public $timestamps = true;

    protected $fillable = [
        'pabellon_id',
        'nombre_pista',
        'tipo_pista',
        'capacidad',
        'precio',
        'cubierta',
        'iluminacion',
        'operativa',
        'hora_apertura',
        'hora_cierre',
    ];
    protected $casts = [
        'cubierta' => 'boolean',
        'iluminacion' => 'boolean',
        'operativa' => 'boolean',
        'hora_apertura' => 'datetime:H:i',
        'hora_cierre' => 'datetime:H:i',
        'precio' => 'decimal:2',
        'capacidad' => 'integer',
    ];
    public function pabellon()
    {
        return $this->belongsTo(Pabellon::class, 'pabellon_id');
    }
    public function reservas()
    {
        // return $this->hasMany(Reserva::class, 'pista_id');
    }
}
