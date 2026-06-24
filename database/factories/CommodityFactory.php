<?php

namespace Database\Factories;

use App\Models\Commodity;
use Database\Seeders\SampleImages;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Commodity>
 */
class CommodityFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->randomElement([
            'Padi', 'Jagung', 'Kedelai', 'Cabai', 'Bawang Merah', 'Tomat',
        ]);

        return [
            'name' => $name,
            'slug' => null,
            'type' => fake()->randomElement(['Pangan', 'Hortikultura', 'Perkebunan']),
            'description' => fake()->sentence(14),
            'image_path' => SampleImages::photo(width: 600, height: 600),
            'unit' => 'ton',
        ];
    }
}
