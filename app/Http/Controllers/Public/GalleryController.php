<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function index(Request $request): Response
    {
        $items = GalleryItem::query()
            ->when($request->string('category')->toString(), fn ($query, string $cat) => $query->where('category', $cat))
            ->orderBy('sort_order')
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('public/galeri', [
            'items' => $items,
            'categories' => GalleryItem::distinct()->orderBy('category')->pluck('category'),
            'filters' => ['category' => $request->string('category')->toString()],
        ]);
    }
}
