<?php

namespace Database\Factories;

use App\Models\Commodity;
use App\Models\CommodityProduction;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CommodityProduction>
 */
class CommodityProductionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $harvestArea = fake()->numberBetween(5000, 100000);
        $productivity = fake()->randomFloat(2, 30, 60);

        return [
            'commodity_id' => Commodity::factory(),
            'year' => fake()->numberBetween(2021, 2025),
            'harvest_area' => $harvestArea,
            'production' => (int) round($harvestArea * $productivity / 10),
            'productivity' => $productivity,
            'region' => 'Sumatera Selatan',
        ];
    }
}
