<?php

namespace Database\Factories;

use App\Models\OrganizationMember;
use Database\Seeders\SampleImages;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<OrganizationMember>
 */
class OrganizationMemberFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'parent_id' => null,
            'name' => fake()->name(),
            'position' => fake()->randomElement(['Kepala Bidang', 'Kepala Seksi', 'Kepala Sub Bagian', 'Staf']),
            'nip' => fake()->numerify('##################'),
            'photo_path' => SampleImages::avatar(fake()->name()),
            'level' => fake()->numberBetween(0, 2),
            'sort_order' => fake()->numberBetween(0, 20),
        ];
    }
}
