<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
class Reserva extends Model
{
    use HasFactory;

    protected $table = 'reserva';
    protected $primaryKey = 'id';
    public $timestamps = true;

    protected $fillable = [
        'pista_id',
        'fecha',
        'hora_inicio',
        'hora_fin',
        'estado',
        'precio',
        'usuario_id'
    ];
    protected $casts = [
        'fecha' => 'date',
        'hora_inicio' => 'datetime:H:i:',
        'hora_fin' => 'datetime:H:i:',
        'precio' => 'decimal:2',
    ];
    public function pista()
    {
        return $this->belongsTo(Pista::class, 'pista_id');
    }

    public function usuario()
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }
}
