<?php

namespace Database\Seeders;

use App\Models\Commodity;
use App\Models\CommodityProduction;
use Illuminate\Database\Seeder;

class CommoditySeeder extends Seeder
{
    /**
     * Seed the application's commodities and their production figures.
     */
    public function run(): void
    {
        foreach ($this->commodities() as $index => $data) {
            $commodity = Commodity::create([
                'name' => $data['name'],
                'type' => $data['type'],
                'description' => $data['description'],
                'image_path' => SampleImages::photo($index, 600, 600),
                'unit' => 'ton',
            ]);

            $this->seedProductions($commodity, $data['base']);
        }
    }

    /**
     * Generate five years of production data with year-over-year variance.
     */
    private function seedProductions(Commodity $commodity, array $base): void
    {
        foreach ([2021, 2022, 2023, 2024, 2025] as $index => $year) {
            $factor = 1 + ($index - 2) * 0.04 + (mt_rand(-30, 30) / 1000);

            $harvestArea = (int) round($base['harvest_area'] * $factor);
            $productivity = round($base['productivity'] * (1 + (mt_rand(-20, 40) / 1000)), 2);
            $production = (int) round($harvestArea * $productivity / 10);

            CommodityProduction::create([
                'commodity_id' => $commodity->id,
                'year' => $year,
                'harvest_area' => $harvestArea,
                'production' => $production,
                'productivity' => $productivity,
                'region' => 'Sumatera Selatan',
            ]);
        }
    }

    /**
     * The fixed list of 12 commodities with base figures.
     *
     * @return array<int, array{name: string, type: string, description: string, base: array{harvest_area: int, productivity: float}}>
     */
    private function commodities(): array
    {
        return [
            [
                'name' => 'Padi',
                'type' => 'Pangan',
                'description' => 'Komoditas pangan utama dan andalan Sumatera Selatan yang dibudidayakan di lahan rawa lebak dan pasang surut.',
                'base' => ['harvest_area' => 525000, 'productivity' => 50.5],
            ],
            [
                'name' => 'Jagung',
                'type' => 'Pangan',
                'description' => 'Tanaman pangan sumber karbohidrat dan bahan pakan ternak yang banyak dikembangkan di lahan kering.',
                'base' => ['harvest_area' => 45000, 'productivity' => 55.0],
            ],
            [
                'name' => 'Kedelai',
                'type' => 'Pangan',
                'description' => 'Tanaman palawija sumber protein nabati yang menjadi bahan baku tahu dan tempe.',
                'base' => ['harvest_area' => 8000, 'productivity' => 15.0],
            ],
            [
                'name' => 'Kacang Tanah',
                'type' => 'Pangan',
                'description' => 'Tanaman palawija bernilai ekonomi yang dimanfaatkan untuk konsumsi dan industri olahan.',
                'base' => ['harvest_area' => 4500, 'productivity' => 13.0],
            ],
            [
                'name' => 'Ubi Kayu',
                'type' => 'Pangan',
                'description' => 'Tanaman umbi sumber karbohidrat dan bahan baku tepung tapioka serta pakan ternak.',
                'base' => ['harvest_area' => 6000, 'productivity' => 220.0],
            ],
            [
                'name' => 'Ubi Jalar',
                'type' => 'Pangan',
                'description' => 'Tanaman umbi pangan alternatif yang kaya gizi dan mudah dibudidayakan.',
                'base' => ['harvest_area' => 3000, 'productivity' => 130.0],
            ],
            [
                'name' => 'Cabai',
                'type' => 'Hortikultura',
                'description' => 'Komoditas hortikultura strategis yang menjadi penyumbang inflasi dan bernilai ekonomi tinggi.',
                'base' => ['harvest_area' => 7000, 'productivity' => 80.0],
            ],
            [
                'name' => 'Bawang Merah',
                'type' => 'Hortikultura',
                'description' => 'Komoditas hortikultura bumbu dapur yang terus dikembangkan untuk mengurangi ketergantungan pasokan.',
                'base' => ['harvest_area' => 1500, 'productivity' => 90.0],
            ],
            [
                'name' => 'Tomat',
                'type' => 'Hortikultura',
                'description' => 'Sayuran buah bernilai ekonomi yang banyak dibudidayakan di dataran tinggi Pagar Alam.',
                'base' => ['harvest_area' => 2000, 'productivity' => 150.0],
            ],
            [
                'name' => 'Kentang',
                'type' => 'Hortikultura',
                'description' => 'Komoditas hortikultura dataran tinggi yang dikembangkan di kawasan Pagar Alam dan sekitarnya.',
                'base' => ['harvest_area' => 1200, 'productivity' => 170.0],
            ],
            [
                'name' => 'Durian',
                'type' => 'Hortikultura',
                'description' => 'Buah unggulan Sumatera Selatan yang terkenal hingga ke berbagai daerah dengan cita rasa khas.',
                'base' => ['harvest_area' => 9000, 'productivity' => 95.0],
            ],
            [
                'name' => 'Jeruk',
                'type' => 'Hortikultura',
                'description' => 'Tanaman buah hortikultura yang dikembangkan untuk memenuhi kebutuhan buah segar masyarakat.',
                'base' => ['harvest_area' => 5000, 'productivity' => 110.0],
            ],
        ];
    }
}
