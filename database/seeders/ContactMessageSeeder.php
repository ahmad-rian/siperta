<?php

namespace Database\Seeders;

use App\Models\ContactMessage;
use Illuminate\Database\Seeder;

class ContactMessageSeeder extends Seeder
{
    /**
     * Seed the application's contact messages.
     */
    public function run(): void
    {
        ContactMessage::factory()->count(4)->create();
        ContactMessage::factory()->count(6)->read()->create();
    }
}
