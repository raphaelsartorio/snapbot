<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    public function showLoginForm()
    {
        return view('login');
    }

    public function login(Request $request)
    {
        $request->validate([
            'usuario' => 'required',
            'senha' => 'required',
        ]);

        $usuario = DB::table('usuarios')->where('usuario', $request->usuario)->first();

        if ($usuario && Hash::check($request->senha, $usuario->senha)) {
            session(['usuario' => $usuario->usuario]);
            return response()->json([
                'success' => true,
                'usuario' => $usuario->usuario
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Usuário ou senha inválidos'
        ], 401);
    }

    public function logout()
    {
        session()->forget('usuario');
        return redirect('/login');
    }
}
