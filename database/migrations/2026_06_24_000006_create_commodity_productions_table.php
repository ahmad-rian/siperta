<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('commodity_productions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('commodity_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('year');
            $table->decimal('harvest_area', 12, 2)->default(0);
            $table->decimal('production', 14, 2)->default(0);
            $table->decimal('productivity', 8, 2)->default(0);
            $table->string('region')->nullable();
            $table->timestamps();

            $table->index(['commodity_id', 'year']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('commodity_productions');
    }
};
