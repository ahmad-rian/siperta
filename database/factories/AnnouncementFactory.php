<?php

namespace Database\Factories;

use App\Models\Announcement;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Announcement>
 */
class AnnouncementFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $titles = [
            'Jadwal Pelatihan Budidaya Hortikultura Tahun 2025',
            'Pengumuman Distribusi Pupuk Bersubsidi Tahap II',
            'Lowongan Tenaga Penyuluh Pertanian Lapangan',
            'Pendaftaran Bantuan Benih Padi Unggul Bersertifikat',
            'Sosialisasi Kartu Tani bagi Kelompok Tani',
            'Pengumuman Verifikasi Data Penerima Alsintan',
            'Jadwal Bimbingan Teknis Pengendalian Hama Terpadu',
            'Pemberitahuan Penyaluran Asuransi Usaha Tani Padi',
        ];

        return [
            'title' => fake()->unique()->randomElement($titles),
            'slug' => null,
            'body' => '<p>'.implode('</p><p>', fake()->paragraphs(3)).'</p>',
            'attachment_path' => null,
            'is_pinned' => false,
            'is_published' => true,
            'published_at' => fake()->dateTimeBetween('-6 months', 'now'),
        ];
    }

    /**
     * Indicate that the announcement is pinned.
     */
    public function pinned(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_pinned' => true,
        ]);
    }
}
