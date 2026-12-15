<?php

use App\Http\Controllers\ArtworkController;
use Illuminate\Support\Facades\Route;
use App\Services\MetMuseumService;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::get('/artworks', [ArtworkController::class, 'index'])
    ->name('artworks.index');

require __DIR__ . '/settings.php';