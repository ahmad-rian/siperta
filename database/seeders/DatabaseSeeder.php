<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            RolePermissionSeeder::class,
            SettingSeeder::class,
            CommoditySeeder::class,
            NewsSeeder::class,
            GallerySeeder::class,
            AnnouncementSeeder::class,
            WorkProgramSeeder::class,
            OrganizationSeeder::class,
            ContactMessageSeeder::class,
            DocumentSeeder::class,
        ]);
    }
}
