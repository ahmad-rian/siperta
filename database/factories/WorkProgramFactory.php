<?php

namespace Database\Factories;

use App\Models\WorkProgram;
use Database\Seeders\SampleImages;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WorkProgram>
 */
class WorkProgramFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->unique()->sentence(4),
            'slug' => null,
            'description' => fake()->paragraph(),
            'icon' => fake()->randomElement(['seedling', 'tractor', 'wheat-awn', 'hand-holding-droplet', 'bug', 'leaf']),
            'image_path' => SampleImages::photo(width: 800, height: 500),
            'year' => 2025,
            'budget' => fake()->numberBetween(500_000_000, 25_000_000_000),
            'status' => fake()->randomElement(['perencanaan', 'berjalan', 'selesai']),
            'sort_order' => fake()->numberBetween(0, 20),
            'is_featured' => false,
        ];
    }

    /**
     * Indicate that the program is a featured flagship program.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }
}
