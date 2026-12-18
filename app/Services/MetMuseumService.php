<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class MetMuseumService
{
    private string $baseUrl = 'https://collectionapi.metmuseum.org/public/collection';

    public function search(string $query, int $limit = 20, int $offset = 0): array
    {
        $cacheKey = 'met_search_' . md5($query . $limit . $offset);
        $fallbackKey = $cacheKey . '_fallback';

        return Cache::remember($cacheKey, now()->addHour(), function () use (
            $query,
            $limit,
            $offset,
            $fallbackKey
        ) {
            try {
                $response = Http::acceptJson()
                    ->timeout(10)
                    ->get($this->baseUrl . '/v1.1/search', [
                        'q' => $query,
                        'hasImages' => true,
                        'limit' => $limit,
                        'offset' => $offset,
                    ]);

                $response->throw();

                $data = $response->json();

                Cache::put($fallbackKey, $data, now()->addDays(7));

                return $data;
            } catch (\Throwable $e) {
                Log::error('Met Museum search failed', [
                    'query' => $query,
                    'error' => $e->getMessage(),
                ]);

                return Cache::get($fallbackKey, [
                    'total' => 0,
                    'objectIDs' => [],
                ]);
            }
        });
    }

    public function getDepartmentObjectIDs(int $departmentId = 11): array
    {
        $cacheKey = 'met_department_objects_' . $departmentId;
        $fallbackKey = $cacheKey . '_fallback';

        return Cache::remember($cacheKey, now()->addDays(7), function () use (
            $departmentId,
            $fallbackKey
        ) {
            try {
                $response = Http::acceptJson()
                    ->timeout(20)
                    ->get($this->baseUrl . '/v1/objects', [
                        'departmentIds' => $departmentId,
                    ]);

                $response->throw();

                $data = $response->json();
                $objectIDs = $data['objectIDs'] ?? [];

                Cache::put($fallbackKey, $objectIDs, now()->addDays(30));

                return $objectIDs;
            } catch (\Throwable $e) {
                Log::error('Met Museum department request failed', [
                    'department_id' => $departmentId,
                    'error' => $e->getMessage(),
                ]);

                return Cache::get($fallbackKey, []);
            }
        });
    }

    public function getArtwork(int $objectID): array
    {
        $cacheKey = 'met_artwork_' . $objectID;
        $fallbackKey = $cacheKey . '_fallback';

        return Cache::remember($cacheKey, now()->addDay(), function () use (
            $objectID,
            $fallbackKey
        ) {
            try {
                $response = Http::acceptJson()
                    ->timeout(10)
                    ->get($this->baseUrl . '/v1/objects/' . $objectID);

                $response->throw();

                $data = $response->json();

                Cache::put($fallbackKey, $data, now()->addDays(7));

                return $data;
            } catch (\Throwable $e) {
                Log::error('Met Museum artwork request failed', [
                    'object_id' => $objectID,
                    'error' => $e->getMessage(),
                ]);

                return Cache::get($fallbackKey, []);
            }
        });
    }
}
