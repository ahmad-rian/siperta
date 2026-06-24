<?php

namespace Database\Factories;

use App\Models\Document;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Document>
 */
class DocumentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(5),
            'description' => fake()->sentence(12),
            'file_path' => 'documents/placeholder.pdf',
            'file_size' => fake()->numberBetween(100_000, 10_000_000),
            'category' => fake()->randomElement(['Laporan', 'Formulir', 'Regulasi', 'Data']),
            'downloads' => fake()->numberBetween(0, 2000),
        ];
    }
}
