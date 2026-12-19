<?php

namespace App\Http\Controllers;

use App\Services\MetMuseumService;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;

class ArtworkController extends Controller
{
    public function __construct(
        private MetMuseumService $met
    ) {}


    public function home(): Response
    {
        $objectIDs = $this->met->getDepartmentObjectIDs(11);

        $featuredArtworks = [];

        foreach ($objectIDs as $objectID) {
            if (count($featuredArtworks) >= 3) {
                break;
            }

            try {
                $artwork = $this->met->getArtwork($objectID);

                if (
                    ($artwork['classification'] ?? '') !== 'Paintings' ||
                    empty($artwork['primaryImageSmall']) ||
                    empty($artwork['title'])
                ) {
                    continue;
                }

                $featuredArtworks[] = [
                    'objectID' => $artwork['objectID'],
                    'title' => $artwork['title'],
                    'artistDisplayName' => $artwork['artistDisplayName'] ?? '',
                    'objectDate' => $artwork['objectDate'] ?? '',
                    'primaryImageSmall' => $artwork['primaryImageSmall'],
                    'objectURL' => $artwork['objectURL'] ?? '',
                ];

            } catch (\Throwable $e) {
                Log::error('Featured artwork request failed', [
                    'id' => $objectID,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return Inertia::render('welcome', [
            'featuredArtworks' => $featuredArtworks,
        ]);
    }

    public function index(Request $request): Response
    {
        $objectIDs = $this->met->getDepartmentObjectIDs(11);

        $perPage = 30;
        $currentPage = max(1, (int) $request->query('page', 1));

        $totalObjects = count($objectIDs);
        $pageObjects = array_slice(
            $objectIDs,
            ($currentPage - 1) * $perPage,
            $perPage
        );

        $artworks = [];

        foreach ($pageObjects as $objectID) {
            try {
                $artwork = $this->met->getArtwork($objectID);

                if (
                    ($artwork['classification'] ?? '') !== 'Paintings' ||
                    empty($artwork['primaryImageSmall']) ||
                    empty($artwork['title'])
                ) {
                    continue;
                }

                $artworks[] = [
                    'objectID' => $artwork['objectID'],
                    'title' => $artwork['title'],
                    'artistDisplayName' => $artwork['artistDisplayName'] ?? '',
                    'objectDate' => $artwork['objectDate'] ?? '',
                    'medium' => $artwork['medium'] ?? '',
                    'primaryImageSmall' => $artwork['primaryImageSmall'],
                    'objectURL' => $artwork['objectURL'] ?? '',
                ];
            } catch (\Throwable $e) {
                Log::error('Met artwork request failed', [
                    'id' => $objectID,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return Inertia::render('explore', [
            'artworks' => $artworks,
            'pagination' => [
                'current_page' => $currentPage,
                'per_page' => $perPage,
                'total_objects' => $totalObjects,
                'has_more' => ($currentPage * $perPage) < $totalObjects,
            ],
        ]);
    }
}