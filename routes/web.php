<?php

use App\Http\Controllers\ArtworkController;
use App\Http\Controllers\SavedArtworkController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ArtworkController::class, 'home'])->name('home');

Route::get('/explore', [ArtworkController::class, 'index'])
    ->name('artworks.index');

Route::inertia('/artwork-details', 'artwork-details')
    ->name('artwork.details');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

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
