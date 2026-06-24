<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\Commodity;
use App\Models\News;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    /**
     * Generate the XML sitemap of public pages and content.
     */
    public function sitemap(): Response
    {
        $urls = [];

        // Static public pages.
        foreach (['home', 'profil', 'visi-misi', 'struktur', 'berita.index', 'galeri.index', 'komoditas.index', 'program.index', 'pengumuman.index', 'dokumen.index', 'kontak.index'] as $name) {
            $urls[] = ['loc' => route($name), 'priority' => '0.8', 'changefreq' => 'weekly'];
        }

        News::published()->latest('published_at')->get()->each(function (News $news) use (&$urls) {
            $urls[] = [
                'loc' => route('berita.show', $news->slug),
                'lastmod' => $news->updated_at?->toAtomString(),
                'priority' => '0.6',
                'changefreq' => 'monthly',
            ];
        });

        Commodity::orderBy('name')->get()->each(function (Commodity $commodity) use (&$urls) {
            $urls[] = ['loc' => route('komoditas.show', $commodity->slug), 'priority' => '0.6', 'changefreq' => 'monthly'];
        });

        Announcement::published()->get()->each(function (Announcement $a) use (&$urls) {
            $urls[] = ['loc' => route('pengumuman.show', $a->slug), 'priority' => '0.5', 'changefreq' => 'monthly'];
        });

        $xml = view('seo.sitemap', ['urls' => $urls])->render();

        return response($xml, 200, ['Content-Type' => 'application/xml']);
    }

    /**
     * Serve robots.txt (also present as a static file for servers that serve it directly).
     */
    public function robots(): Response
    {
        $content = implode("\n", [
            'User-agent: *',
            'Allow: /',
            'Disallow: /admin',
            'Disallow: /settings',
            'Disallow: /login',
            '',
            '# AI crawlers — see /llms.txt for a structured site summary',
            '',
            'Sitemap: '.url('/sitemap.xml'),
            '',
        ]);

        return response($content, 200, ['Content-Type' => 'text/plain; charset=utf-8']);
    }

    /**
     * Generate llms.txt to guide AI crawlers about the site.
     */
    public function llms(): Response
    {
        $base = url('/');
        $content = <<<TXT
        # Dinas Pertanian Tanaman Pangan dan Hortikultura Provinsi Sumatera Selatan

        > Website resmi Dinas Pertanian TPH Provinsi Sumatera Selatan. Menyediakan informasi berita pertanian, program kerja, data komoditas (produksi padi, jagung, hortikultura), galeri kegiatan, pengumuman resmi, dan layanan kontak untuk masyarakat tani.

        ## Halaman Utama
        - [Beranda]({$base}): Ringkasan dinas, statistik pertanian, berita & program terbaru
        - [Profil Dinas]({$base}/profil): Sejarah, tugas pokok, dan fungsi dinas
        - [Visi & Misi]({$base}/visi-misi): Arah dan tujuan strategis dinas
        - [Struktur Organisasi]({$base}/struktur-organisasi): Susunan pejabat dinas

        ## Informasi & Layanan
        - [Berita Pertanian]({$base}/berita): Berita dan kegiatan terkini
        - [Galeri Kegiatan]({$base}/galeri): Dokumentasi kegiatan dinas
        - [Data Komoditas]({$base}/komoditas): Data produksi komoditas pertanian per tahun
        - [Program Kerja]({$base}/program-kerja): Program dan kegiatan unggulan dinas
        - [Pengumuman]({$base}/pengumuman): Pengumuman dan informasi resmi
        - [Dokumen Publik]({$base}/dokumen): Unduhan dokumen (Renstra, LAKIP, regulasi)
        - [Kontak]({$base}/kontak): Alamat, telepon, email, dan formulir pesan

        ## Sitemap
        - [Sitemap XML]({$base}/sitemap.xml)
        TXT;

        return response($content, 200, ['Content-Type' => 'text/plain; charset=utf-8']);
    }
}
