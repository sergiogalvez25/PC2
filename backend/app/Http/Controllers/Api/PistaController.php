<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Pista;
use App\Http\Resources\PistaResource;
class PistaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pistas = Pista::all();
        return PistaResource::collection($pistas);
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
    public function show(Pista $pista)
    {
        $pista->load('pabellon');
        return new PistaResource($pista);
        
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
