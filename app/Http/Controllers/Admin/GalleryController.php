<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\GalleryItemRequest;
use App\Models\GalleryItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function index(Request $request): Response
    {
        $items = GalleryItem::when($request->string('q')->toString(), fn ($query, string $term) => $query->where('title', 'like', "%{$term}%"))
            ->orderBy('sort_order')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/galeri/index', [
            'items' => $items,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/galeri/form');
    }

    public function store(GalleryItemRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['image_path'] = $request->file('image')->store('gallery', 'public');
        unset($data['image']);

        GalleryItem::create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Galeri berhasil ditambahkan.')]);

        return to_route('admin.galeri.index');
    }

    public function edit(GalleryItem $galeri): Response
    {
        return Inertia::render('admin/galeri/form', [
            'item' => $galeri,
        ]);
    }

    public function update(GalleryItemRequest $request, GalleryItem $galeri): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($galeri->image_path) {
                Storage::disk('public')->delete($galeri->image_path);
            }
            $data['image_path'] = $request->file('image')->store('gallery', 'public');
        }

        unset($data['image']);

        $galeri->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Galeri berhasil diperbarui.')]);

        return to_route('admin.galeri.index');
    }

    public function destroy(GalleryItem $galeri): RedirectResponse
    {
        if ($galeri->image_path) {
            Storage::disk('public')->delete($galeri->image_path);
        }

        $galeri->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Galeri berhasil dihapus.')]);

        return to_route('admin.galeri.index');
    }
}
