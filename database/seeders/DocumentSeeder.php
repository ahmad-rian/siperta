<?php

namespace Database\Seeders;

use App\Models\Document;
use Illuminate\Database\Seeder;

class DocumentSeeder extends Seeder
{
    /**
     * Seed the application's documents.
     */
    public function run(): void
    {
        foreach ($this->documents() as $document) {
            Document::factory()->create($document);
        }
    }

    /**
     * @return array<int, array{title: string, description: string, category: string}>
     */
    private function documents(): array
    {
        return [
            [
                'title' => 'Rencana Strategis Dinas Pertanian 2021-2026',
                'description' => 'Dokumen perencanaan strategis lima tahunan Dinas Pertanian Provinsi Sumatera Selatan.',
                'category' => 'Laporan',
            ],
            [
                'title' => 'LAKIP Tahun 2024',
                'description' => 'Laporan Akuntabilitas Kinerja Instansi Pemerintah Tahun Anggaran 2024.',
                'category' => 'Laporan',
            ],
            [
                'title' => 'Rencana Kerja Tahun 2025',
                'description' => 'Dokumen Rencana Kerja Tahunan Dinas Pertanian Tahun 2025.',
                'category' => 'Laporan',
            ],
            [
                'title' => 'Formulir Permohonan Bantuan Benih',
                'description' => 'Formulir pengajuan permohonan bantuan benih unggul bagi kelompok tani.',
                'category' => 'Formulir',
            ],
            [
                'title' => 'Data Statistik Pertanian 2024',
                'description' => 'Kompilasi data luas panen, produksi, dan produktivitas komoditas pertanian Tahun 2024.',
                'category' => 'Data',
            ],
            [
                'title' => 'Peraturan Daerah tentang Pertanian',
                'description' => 'Peraturan Daerah Provinsi Sumatera Selatan terkait penyelenggaraan urusan pertanian.',
                'category' => 'Regulasi',
            ],
            [
                'title' => 'Petunjuk Teknis Pupuk Bersubsidi',
                'description' => 'Petunjuk teknis penyaluran dan penggunaan pupuk bersubsidi bagi petani.',
                'category' => 'Regulasi',
            ],
        ];
    }
}
