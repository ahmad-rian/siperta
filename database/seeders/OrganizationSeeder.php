<?php

namespace Database\Seeders;

use App\Models\OrganizationMember;
use Illuminate\Database\Seeder;

class OrganizationSeeder extends Seeder
{
    /**
     * Seed the application's organization hierarchy.
     */
    public function run(): void
    {
        $kepalaDinas = OrganizationMember::create([
            'parent_id' => null,
            'name' => 'Ir. H. Bambang Pramono, M.Si.',
            'position' => 'Kepala Dinas',
            'nip' => '196805121994031008',
            'level' => 0,
            'sort_order' => 0,
        ]);

        $sekretaris = OrganizationMember::create([
            'parent_id' => $kepalaDinas->id,
            'name' => 'Dra. Hj. Sri Wahyuni, M.M.',
            'position' => 'Sekretaris',
            'nip' => '197003221995032005',
            'level' => 1,
            'sort_order' => 0,
        ]);

        OrganizationMember::create([
            'parent_id' => $kepalaDinas->id,
            'name' => 'Ir. Hendra Gunawan, M.P.',
            'position' => 'Kepala Bidang Tanaman Pangan',
            'nip' => '197105101996031004',
            'level' => 1,
            'sort_order' => 1,
        ]);

        OrganizationMember::create([
            'parent_id' => $kepalaDinas->id,
            'name' => 'Ir. Dewi Lestari, M.Si.',
            'position' => 'Kepala Bidang Hortikultura',
            'nip' => '197402181998032006',
            'level' => 1,
            'sort_order' => 2,
        ]);

        OrganizationMember::create([
            'parent_id' => $kepalaDinas->id,
            'name' => 'Ir. Ahmad Saputra, M.T.',
            'position' => 'Kepala Bidang Sarana Prasarana',
            'nip' => '197309142000031003',
            'level' => 1,
            'sort_order' => 3,
        ]);

        OrganizationMember::create([
            'parent_id' => $kepalaDinas->id,
            'name' => 'Ir. Rina Marlina, M.P.',
            'position' => 'Kepala Bidang Penyuluhan',
            'nip' => '197512252001122004',
            'level' => 1,
            'sort_order' => 4,
        ]);

        OrganizationMember::create([
            'parent_id' => $sekretaris->id,
            'name' => 'Hj. Siti Aminah, S.E.',
            'position' => 'Kasubbag Umum & Kepegawaian',
            'nip' => '197808112003122007',
            'level' => 2,
            'sort_order' => 0,
        ]);

        OrganizationMember::create([
            'parent_id' => $sekretaris->id,
            'name' => 'Yusuf Hidayat, S.E., M.M.',
            'position' => 'Kasubbag Keuangan',
            'nip' => '198001172005011009',
            'level' => 2,
            'sort_order' => 1,
        ]);

        OrganizationMember::create([
            'parent_id' => $sekretaris->id,
            'name' => 'Eka Putri Handayani, S.P., M.Si.',
            'position' => 'Kasubbag Perencanaan',
            'nip' => '198205232006042010',
            'level' => 2,
            'sort_order' => 2,
        ]);

        OrganizationMember::query()->get()->each(function (OrganizationMember $member): void {
            $member->update(['photo_path' => SampleImages::avatar($member->name)]);
        });
    }
}
