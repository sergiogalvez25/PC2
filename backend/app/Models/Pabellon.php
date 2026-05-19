<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pabellon extends Model
{
    use HasFactory;
    
    protected $table = 'pabellon';
    protected $primaryKey = 'id';
    public $timestamps = true;

    protected $fillable = [
        'nombre_pabellon',
        'hora_apertura',
        'hora_cierre',
    ];

    public function pistas()
    {
      return $this->hasMany(Pista::class, 'pabellon_id');
    }
}
