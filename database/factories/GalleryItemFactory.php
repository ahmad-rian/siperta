<?php

namespace Database\Factories;

use App\Models\GalleryItem;
use Database\Seeders\SampleImages;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<GalleryItem>
 */
class GalleryItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $category = fake()->randomElement(['Panen', 'Pelatihan', 'Kunjungan', 'Bantuan', 'Rapat']);

        $titles = [
            'Panen' => 'Panen Raya Padi bersama Kelompok Tani',
            'Pelatihan' => 'Pelatihan Budidaya Hortikultura Petani',
            'Kunjungan' => 'Kunjungan Lapangan ke Sentra Produksi Padi',
            'Bantuan' => 'Penyerahan Bantuan Alat Mesin Pertanian',
            'Rapat' => 'Rapat Koordinasi Penyuluh Pertanian',
        ];

        return [
            'title' => $titles[$category].' '.fake()->city(),
            'description' => fake()->sentence(12),
            'image_path' => SampleImages::photo(width: 800, height: 800),
            'category' => $category,
            'taken_at' => fake()->dateTimeBetween('-1 year', 'now'),
            'sort_order' => fake()->numberBetween(0, 50),
        ];
    }
}
