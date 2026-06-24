<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Seed the application's users.
     */
    public function run(): void
    {
        User::factory()->superAdmin()->create([
            'name' => 'Super Administrator',
            'email' => 'superadmin@disperta.sumselprov.go.id',
        ]);

        User::factory()->create([
            'name' => 'Administrator Dinas',
            'email' => 'admin@disperta.sumselprov.go.id',
        ]);
    }
}
