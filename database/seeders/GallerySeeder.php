<?php

namespace Database\Seeders;

use App\Models\GalleryItem;
use Illuminate\Database\Seeder;

class GallerySeeder extends Seeder
{
    /**
     * Seed the application's gallery items.
     */
    public function run(): void
    {
        GalleryItem::factory()->count(20)->create();
    }
}
