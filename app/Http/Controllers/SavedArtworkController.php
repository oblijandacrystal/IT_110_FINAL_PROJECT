<?php

namespace App\Http\Controllers;

use App\Models\SavedArtwork;
use App\Services\MetMuseumService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class SavedArtworkController extends Controller
{

    public function __construct(
        private MetMuseumService $met
    ) {}


    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $savedArtworks = $request->user()
            ->savedArtworks()
            ->latest()
            ->get();

        $artworks = $savedArtworks->map(function ($saved) {
            try {
                $artwork = $this->met->getArtwork($saved->object_id);

                return [
                    'id' => $saved->id,
                    'objectID' => $saved->object_id,
                    'title' => $artwork['title'] ?? 'Unknown Artwork',
                    'artistDisplayName' => $artwork['artistDisplayName'] ?? 'Unknown Artist',
                    'objectDate' => $artwork['objectDate'] ?? '',
                    'primaryImageSmall' => $artwork['primaryImageSmall'] ?? '',
                    'objectURL' => $artwork['objectURL'] ?? '',
                    'note' => $saved->note,
                ];
            } catch (\Throwable $e) {
                Log::warning('Unable to retrieve saved artwork.', [
                    'object_id' => $saved->object_id,
                    'error' => $e->getMessage(),
                ]);

                return null;
            }
        })->filter()->values();

        return Inertia::render('my-collection', [
            'artworks' => $artworks,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'object_id' => ['required', 'integer', 'min:1'],
        ]);

        try {
            // Verify that the artwork exists in the Met Museum API.
            $artwork = $this->met->getArtwork($validated['object_id']);

            if (empty($artwork['objectID'])) {
                return back()->withErrors([
                    'object_id' => 'Artwork could not be found.',
                ]);
            }

            // Save the artwork under the currently logged-in user.
            $request->user()->savedArtworks()->firstOrCreate([
                'object_id' => $validated['object_id'],
            ]);

            return back()->with('success', 'Artwork added to your collection!');
        } catch (\Throwable $e) {
            Log::warning('Unable to save artwork.', [
                'object_id' => $validated['object_id'],
                'error' => $e->getMessage(),
            ]);

            return back()->withErrors([
                'object_id' => 'Unable to retrieve this artwork. Please try again.',
            ]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'note' => ['nullable', 'string', 'max:1000'],
        ]);

        $savedArtwork = $request->user()
            ->savedArtworks()
            ->findOrFail($id);

        $savedArtwork->update([
            'note' => $validated['note'] ?? null,
        ]);

        return back()->with('success', 'Artwork note updated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, string $id)
    {
         $savedArtwork = $request->user()
        ->savedArtworks()
        ->findOrFail($id);

    $savedArtwork->delete();

    return back()->with('success', 'Artwork removed from your collection!');
    }
}
