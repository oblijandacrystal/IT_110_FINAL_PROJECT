<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up(): void
    {
        Schema::create('saved_artworks', function (Blueprint $table) {
            $table->id();

            
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            $table->unsignedBigInteger('object_id');
            
            $table->text('note')->nullable();

            $table->unique(['user_id', 'object_id']);

            $table->timestamps();
        });
    }


    public function down(): void
    {
        Schema::dropIfExists('saved_artworks');
    }
};
