<?php

namespace Database\Factories;

use App\Models\ContactMessage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ContactMessage>
 */
class ContactMessageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subjects = [
            'Permohonan Bantuan Benih Padi',
            'Pertanyaan Distribusi Pupuk Bersubsidi',
            'Pendaftaran Kelompok Tani',
            'Informasi Pelatihan Pertanian',
            'Pengaduan Hama Tanaman',
            'Permintaan Data Statistik Pertanian',
        ];

        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'subject' => fake()->randomElement($subjects),
            'message' => fake()->paragraph(),
            'is_read' => false,
            'replied_at' => null,
        ];
    }

    /**
     * Indicate that the message has been read and replied to.
     */
    public function read(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_read' => true,
            'replied_at' => fake()->dateTimeBetween('-2 months', 'now'),
        ]);
    }
}
