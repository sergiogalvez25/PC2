<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function register(Request $request) {
        
        $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8',
            // ¿poner confirmacion contraseña?
            // 'password_confirmation' => 'required|same:password',
        ]);
        $usuario = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);

        $token = $usuario->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Usuario registrado exitosamente.',
            'user' => $usuario,
            'token' => $token,
        ]);
        
    }

    public function login(Request $request) {
        
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);
        if(!Auth::attempt([
            'email' => $request->email,
            'password' => $request->password,
        ])) {
            return response()->json([
                'message' => 'Credenciales incorrectas.',
            ], 401);
        }

        // saca el usuario
        $usuario = User::where('email', $request->email)->first();

        //genera el token
        $token = $usuario->createToken('auth_token')->plainTextToken;

        //devolver usuario + token
        return response()->json([
            'user' => $usuario,
            'token' => $token,
        ], 200);
    }
    
    public function logout(Request $request) {
        
        $request->user()->currentAccessToken()->delete();
        
        return response()->json([
            'message' => 'Seson cerrada exitosamente.',
        ]);
    }
    
}
