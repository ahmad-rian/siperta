<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Commodity;
use App\Models\CommodityProduction;
use App\Models\ContactMessage;
use App\Models\Document;
use App\Models\GalleryItem;
use App\Models\News;
use App\Models\User;
use App\Models\WorkProgram;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $latestYear = (int) CommodityProduction::max('year');

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'news' => News::count(),
                'gallery' => GalleryItem::count(),
                'commodities' => Commodity::count(),
                'programs' => WorkProgram::count(),
                'announcements' => Announcement::count(),
                'documents' => Document::count(),
                'users' => User::count(),
                'unreadMessages' => ContactMessage::where('is_read', false)->count(),
            ],
            // Total production per year (line/area chart)
            'productionByYear' => CommodityProduction::select('year', DB::raw('SUM(production) as total'))
                ->groupBy('year')
                ->orderBy('year')
                ->get()
                ->map(fn ($row) => ['year' => (string) $row->year, 'total' => round((float) $row->total)]),
            // Production of the latest year per commodity (bar chart)
            'productionByCommodity' => Commodity::query()
                ->withSum(['productions as total' => fn ($q) => $q->where('year', $latestYear)], 'production')
                ->orderByDesc('total')
                ->take(8)
                ->get()
                ->map(fn ($c) => ['name' => $c->name, 'total' => round((float) $c->total)]),
            // Commodity count per type (pie chart)
            'commodityByType' => Commodity::select('type', DB::raw('COUNT(*) as total'))
                ->groupBy('type')
                ->get()
                ->map(fn ($row) => ['type' => $row->type, 'total' => (int) $row->total]),
            // Work programs per status
            'programsByStatus' => WorkProgram::select('status', DB::raw('COUNT(*) as total'))
                ->groupBy('status')
                ->get()
                ->map(fn ($row) => ['status' => $row->status, 'total' => (int) $row->total]),
            'latestMessages' => ContactMessage::latest()->take(5)->get(),
            'latestYear' => $latestYear,
        ]);
    }
}
