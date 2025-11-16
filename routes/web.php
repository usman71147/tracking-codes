<?php

use App\Http\Controllers\CustomerPageController;
use App\Http\Controllers\TrackingCodeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('HelloWorld');
});

// Customer-facing routes
Route::prefix('customer')->group(function () {
    Route::get('/{any?}', [CustomerPageController::class, 'show'])->where('any', '.*');
});

// Settings routes (require authentication)
// For testing, you can temporarily comment out the 'auth' middleware
Route::middleware('auth')->prefix('settings')->group(function () {
    Route::resource('tracking-codes', TrackingCodeController::class);
});

// TEMPORARY: Quick test route to create a user and login (remove in production)
Route::get('/test-login', function () {
    $user = \App\Models\User::firstOrCreate(
        ['email' => 'test@example.com'],
        [
            'name' => 'Test User',
            'password' => bcrypt('password'),
        ]
    );
    auth()->login($user);
    return redirect('/settings/tracking-codes');
});