<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Commodity;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CommodityController extends Controller
{
    public function index(Request $request): Response
    {
        $commodities = Commodity::query()
            ->withSum(['productions as latest_production' => function ($query) {
                $query->whereRaw('year = (select max(year) from commodity_productions)');
            }], 'production')
            ->when($request->string('type')->toString(), fn ($query, string $type) => $query->where('type', $type))
            ->orderBy('name')
            ->get();

        return Inertia::render('public/komoditas/index', [
            'commodities' => $commodities,
            'types' => Commodity::distinct()->orderBy('type')->pluck('type'),
            'filters' => ['type' => $request->string('type')->toString()],
        ]);
    }

    public function show(Commodity $commodity): Response
    {
        return Inertia::render('public/komoditas/show', [
            'commodity' => $commodity,
            'productions' => $commodity->productions()->orderBy('year')->get(),
        ]);
    }
}
