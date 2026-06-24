<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Seed the application's settings.
     */
    public function run(): void
    {
        Setting::set(
            'site_name',
            'Dinas Pertanian Tanaman Pangan dan Hortikultura Provinsi Sumatera Selatan',
            'general'
        );

        Setting::set('hero_title', 'Membangun Pertanian Sumatera Selatan yang Maju dan Mandiri', 'hero');
        Setting::set(
            'hero_subtitle',
            'Mewujudkan ketahanan pangan dan kesejahteraan petani melalui inovasi dan pelayanan prima.',
            'hero'
        );

        Setting::set(
            'profil_sejarah',
            '<p>Dinas Pertanian Tanaman Pangan dan Hortikultura Provinsi Sumatera Selatan merupakan unsur pelaksana '
            .'urusan pemerintahan bidang pertanian yang menjadi kewenangan daerah provinsi. Dibentuk untuk menjawab '
            .'tantangan pembangunan pertanian di wilayah Sumatera Selatan yang memiliki potensi lahan rawa lebak dan '
            .'pasang surut yang luas, dinas ini terus berkembang seiring dengan dinamika kebijakan otonomi daerah.</p>'
            .'<p>Sejak terbentuk, dinas berperan strategis dalam menjadikan Sumatera Selatan sebagai salah satu lumbung '
            .'pangan nasional, khususnya komoditas padi. Berbagai program optimasi lahan, mekanisasi, dan penguatan '
            .'kelembagaan petani dilaksanakan secara berkelanjutan untuk meningkatkan produksi dan produktivitas '
            .'pertanian demi kesejahteraan masyarakat tani.</p>',
            'profil'
        );

        Setting::set(
            'profil_tupoksi',
            '<p>Dinas mempunyai tugas membantu Gubernur melaksanakan urusan pemerintahan bidang pertanian yang menjadi '
            .'kewenangan daerah dan tugas pembantuan. Dalam menyelenggarakan tugas tersebut, dinas menyelenggarakan '
            .'fungsi sebagai berikut:</p>'
            .'<ul>'
            .'<li>Perumusan kebijakan teknis di bidang tanaman pangan dan hortikultura;</li>'
            .'<li>Pelaksanaan kebijakan di bidang sarana dan prasarana pertanian;</li>'
            .'<li>Pelaksanaan penyuluhan dan pemberdayaan petani;</li>'
            .'<li>Pengendalian dan penanggulangan organisme pengganggu tumbuhan;</li>'
            .'<li>Pemantauan, evaluasi, dan pelaporan penyelenggaraan urusan pertanian;</li>'
            .'<li>Pelaksanaan administrasi dinas dan fungsi lain yang diberikan oleh Gubernur.</li>'
            .'</ul>',
            'profil'
        );

        Setting::set(
            'profil_visi',
            'Terwujudnya pertanian Sumatera Selatan yang maju, mandiri, dan berdaya saing menuju kesejahteraan petani.',
            'profil'
        );

        Setting::set(
            'profil_misi',
            json_encode([
                'Meningkatkan produksi dan produktivitas tanaman pangan dan hortikultura.',
                'Mengoptimalkan pemanfaatan lahan rawa lebak dan pasang surut secara berkelanjutan.',
                'Memperkuat penyediaan sarana dan prasarana pertanian yang modern.',
                'Meningkatkan kapasitas sumber daya manusia dan kelembagaan petani.',
                'Mewujudkan tata kelola pemerintahan yang bersih, transparan, dan akuntabel.',
            ], JSON_UNESCAPED_UNICODE),
            'profil'
        );

        Setting::set('kontak_alamat', 'Jl. Kapten A. Rivai No. 11, Palembang, Sumatera Selatan 30114', 'kontak');
        Setting::set('kontak_telepon', '(0711) 311222', 'kontak');
        Setting::set('kontak_email', 'disperta@sumselprov.go.id', 'kontak');
        Setting::set(
            'kontak_maps',
            '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.0!2d104.745!3d-2.976'
            .'!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPalembang!5e0!3m2!1sid!2sid!4v0" '
            .'width="100%" height="400" style="border:0;" allowfullscreen="" loading="lazy" '
            .'referrerpolicy="no-referrer-when-downgrade"></iframe>',
            'kontak'
        );
        Setting::set('kontak_facebook', 'https://www.facebook.com/dispertasumsel', 'kontak');
        Setting::set('kontak_instagram', 'https://www.instagram.com/dispertasumsel', 'kontak');
        Setting::set('kontak_youtube', 'https://www.youtube.com/@dispertasumsel', 'kontak');
    }
}
