<?php

namespace Database\Factories;

use App\Models\News;
use App\Models\User;
use Database\Seeders\SampleImages;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<News>
 */
class NewsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $titles = [
            'Petani Sumsel Panen Raya Padi di Lahan Rawa Lebak',
            'Dinas Pertanian Salurkan Bantuan Benih Unggul Bersertifikat',
            'Gerakan Tanam Serentak Tingkatkan Produksi Pangan',
            'Pelatihan Pengendalian Hama Terpadu bagi Penyuluh',
            'Optimasi Lahan Rawa Dongkrak Produktivitas Padi',
            'Distribusi Pupuk Bersubsidi Tepat Sasaran di Banyuasin',
            'Komoditas Cabai Sumsel Tembus Pasar Antar Provinsi',
            'Inovasi Teknologi Pertanian Modern di Ogan Komering Ilir',
            'Sosialisasi Asuransi Usaha Tani Padi kepada Kelompok Tani',
            'Peningkatan Indeks Pertanaman melalui Pompanisasi',
            'Pengembangan Kawasan Hortikultura di Pagar Alam',
            'Dinas Pertanian Dorong Regenerasi Petani Muda',
        ];

        $title = fake()->randomElement($titles).' '.fake()->city();

        return [
            'user_id' => User::factory(),
            'title' => $title,
            'slug' => null,
            'excerpt' => fake()->sentence(15),
            'body' => '<p>'.implode('</p><p>', fake()->paragraphs(4)).'</p>',
            'thumbnail_path' => SampleImages::photo(width: 800, height: 500),
            'category' => fake()->randomElement(['Berita', 'Kegiatan', 'Pengumuman', 'Program']),
            'views' => fake()->numberBetween(0, 5000),
            'is_published' => true,
            'published_at' => fake()->dateTimeBetween('-6 months', 'now'),
        ];
    }

    /**
     * Indicate that the news is a draft (unpublished).
     */
    public function draft(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_published' => false,
            'published_at' => null,
        ]);
    }
}
