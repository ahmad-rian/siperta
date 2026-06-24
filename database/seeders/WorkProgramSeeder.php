<?php

namespace Database\Seeders;

use App\Models\WorkProgram;
use Illuminate\Database\Seeder;

class WorkProgramSeeder extends Seeder
{
    /**
     * Seed the application's work programs.
     */
    public function run(): void
    {
        foreach ($this->featuredPrograms() as $sortOrder => $program) {
            WorkProgram::factory()->featured()->create([
                ...$program,
                'sort_order' => $sortOrder,
            ]);
        }

        foreach ($this->regularPrograms() as $index => $program) {
            WorkProgram::factory()->create([
                ...$program,
                'sort_order' => $index + 10,
            ]);
        }
    }

    /**
     * @return array<int, array{title: string, description: string, icon: string, status: string}>
     */
    private function featuredPrograms(): array
    {
        return [
            [
                'title' => 'Gerakan Tanam Padi Serentak',
                'description' => 'Program percepatan tanam padi serentak untuk meningkatkan indeks pertanaman dan produksi pangan di seluruh kabupaten/kota.',
                'icon' => 'seedling',
                'status' => 'berjalan',
            ],
            [
                'title' => 'Optimasi Lahan Rawa Lebak',
                'description' => 'Pemanfaatan dan optimalisasi lahan rawa lebak dan pasang surut melalui perbaikan tata air dan mekanisasi pertanian.',
                'icon' => 'hand-holding-droplet',
                'status' => 'berjalan',
            ],
            [
                'title' => 'Pengendalian Hama Terpadu',
                'description' => 'Pengendalian organisme pengganggu tumbuhan secara terpadu untuk menekan kehilangan hasil panen petani.',
                'icon' => 'bug',
                'status' => 'berjalan',
            ],
            [
                'title' => 'Bantuan Benih Unggul Bersertifikat',
                'description' => 'Penyaluran benih padi dan palawija unggul bersertifikat kepada kelompok tani untuk meningkatkan produktivitas.',
                'icon' => 'wheat-awn',
                'status' => 'berjalan',
            ],
        ];
    }

    /**
     * @return array<int, array{title: string, description: string, icon: string, status: string}>
     */
    private function regularPrograms(): array
    {
        return [
            [
                'title' => 'Pengembangan Kawasan Hortikultura',
                'description' => 'Pengembangan sentra produksi hortikultura unggulan seperti cabai, bawang merah, dan buah-buahan.',
                'icon' => 'leaf',
                'status' => 'perencanaan',
            ],
            [
                'title' => 'Mekanisasi dan Bantuan Alsintan',
                'description' => 'Penyediaan alat dan mesin pertanian modern untuk meningkatkan efisiensi usaha tani.',
                'icon' => 'tractor',
                'status' => 'berjalan',
            ],
            [
                'title' => 'Penguatan Penyuluhan Pertanian',
                'description' => 'Peningkatan kapasitas penyuluh dan kelembagaan petani melalui bimbingan teknis berkelanjutan.',
                'icon' => 'leaf',
                'status' => 'berjalan',
            ],
            [
                'title' => 'Asuransi Usaha Tani Padi',
                'description' => 'Perlindungan usaha tani padi dari risiko gagal panen melalui program asuransi pertanian.',
                'icon' => 'seedling',
                'status' => 'selesai',
            ],
        ];
    }
}
