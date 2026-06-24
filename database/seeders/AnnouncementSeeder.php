<?php

namespace Database\Seeders;

use App\Models\Announcement;
use Illuminate\Database\Seeder;

class AnnouncementSeeder extends Seeder
{
    /**
     * Seed the application's announcements.
     */
    public function run(): void
    {
        Announcement::factory()->count(2)->pinned()->create();
        Announcement::factory()->count(6)->create();
    }
}
