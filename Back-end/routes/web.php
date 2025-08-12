<?php

use Illuminate\Support\Facades\Route;


use App\Http\Controllers\LoginController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

Route::get('/dashboard', function () {
    if (!session('usuario')) {
        return redirect('/login');
    }
    return 'Bem-vindo, ' . session('usuario');
})->name('dashboard');
