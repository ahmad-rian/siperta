<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Commodity;
use App\Models\CommodityProduction;
use App\Models\GalleryItem;
use App\Models\News;
use App\Models\Setting;
use App\Models\WorkProgram;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $latestYear = CommodityProduction::max('year');

        return Inertia::render('public/home', [
            'hero' => [
                'title' => Setting::get('hero_title', 'Membangun Pertanian Sumatera Selatan yang Maju dan Mandiri'),
                'subtitle' => Setting::get('hero_subtitle', 'Dinas Pertanian Tanaman Pangan dan Hortikultura Provinsi Sumatera Selatan'),
            ],
            'stats' => [
                'news' => News::published()->count(),
                'commodities' => Commodity::count(),
                'programs' => WorkProgram::count(),
                'production' => (float) CommodityProduction::where('year', $latestYear)->sum('production'),
                'production_year' => $latestYear,
            ],
            'latestNews' => News::published()->latest('published_at')->take(6)->get(),
            'featuredPrograms' => WorkProgram::where('is_featured', true)->orderBy('sort_order')->take(4)->get(),
            'gallery' => GalleryItem::latest()->take(8)->get(),
            'announcements' => Announcement::published()->orderByDesc('is_pinned')->latest('published_at')->take(4)->get(),
        ]);
    }
}
