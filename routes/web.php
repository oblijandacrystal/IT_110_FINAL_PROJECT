<?php

use App\Http\Controllers\ArtworkController;
use Illuminate\Support\Facades\Route;
use App\Services\MetMuseumService;
use App\Http\Controllers\SavedArtworkController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::get('/artworks', [ArtworkController::class, 'index'])
    ->name('artworks.index');

Route::middleware(['auth'])->group(function () {
    Route::get('/my-collection', [SavedArtworkController::class, 'index'])
        ->name('collection.index');

    Route::post('/my-collection', [SavedArtworkController::class, 'store'])
        ->name('collection.store');

    Route::put('/my-collection/{id}', [SavedArtworkController::class, 'update'])
        ->name('collection.update');

    Route::delete('/my-collection/{id}', [SavedArtworkController::class, 'destroy'])
        ->name('collection.destroy');
});

require __DIR__ . '/settings.php';
