<?php

namespace Database\Seeders;

use App\Models\News;
use App\Models\User;
use Illuminate\Database\Seeder;

class NewsSeeder extends Seeder
{
    /**
     * Seed the application's news articles.
     */
    public function run(): void
    {
        $userIds = User::pluck('id');

        News::factory()
            ->count(18)
            ->state(fn (): array => ['user_id' => $userIds->random()])
            ->create();
    }
}
