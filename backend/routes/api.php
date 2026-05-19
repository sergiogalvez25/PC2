<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PabellonController;
use App\Http\Controllers\Api\PistaController;
use App\Http\Controllers\Api\ReservaController;
use App\Http\Controllers\Api\AuthController;


// Rutas Publicas (Ver pabellones y pistas) Todos + Individual

Route::get('pabellones', [PabellonController::class, 'index']);
Route::get('pabellones/{pabellon}', [PabellonController::class, 'show']);
Route::get('pabellones/{pabellon}/disponibilidad', [PabellonController::class, 'disponibilidad']);
Route::get('pistas', [PistaController::class, 'index']);
Route::get('pistas/{pista}', [PistaController::class, 'show']);

//rutas autenticacion de usuario 
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::post('logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');



// Rutas privadas  (Reservas)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('reservas', [ReservaController::class, 'index']);
    Route::get('reservas/{reserva}', [ReservaController::class, 'show']);
    Route::post('reservas', [ReservaController::class, 'store']);
    Route::put('reservas/{reserva}', [ReservaController::class, 'update']);
    Route::delete('reservas/{reserva}', [ReservaController::class, 'destroy']);
});


