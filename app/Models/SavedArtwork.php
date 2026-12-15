<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SavedArtwork extends Model
{
    protected $fillable = [
        'user_id',
        'object_id',
        'note',
    ];

    protected function casts(): array
    {
        return [
            'object_id' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
