<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CommodityRequest;
use App\Models\Commodity;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class CommodityController extends Controller
{
    public function index(Request $request): Response
    {
        $commodities = Commodity::withCount('productions')
            ->when($request->string('q')->toString(), fn ($query, string $term) => $query->where('name', 'like', "%{$term}%"))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/komoditas/index', [
            'commodities' => $commodities,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/komoditas/form');
    }

    public function store(CommodityRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $productions = $data['productions'] ?? [];
        unset($data['productions']);

        if ($request->hasFile('image')) {
            $data['image_path'] = $request->file('image')->store('commodities', 'public');
        }

        unset($data['image']);

        $commodity = Commodity::create($data);
        $this->syncProductions($commodity, $productions);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Komoditas berhasil ditambahkan.')]);

        return to_route('admin.komoditas.index');
    }

    public function edit(Commodity $komoditas): Response
    {
        return Inertia::render('admin/komoditas/form', [
            'item' => $komoditas->load(['productions' => fn ($query) => $query->orderBy('year')]),
        ]);
    }

    public function update(CommodityRequest $request, Commodity $komoditas): RedirectResponse
    {
        $data = $request->validated();
        $productions = $data['productions'] ?? [];
        unset($data['productions']);

        if ($request->hasFile('image')) {
            if ($komoditas->image_path) {
                Storage::disk('public')->delete($komoditas->image_path);
            }
            $data['image_path'] = $request->file('image')->store('commodities', 'public');
        }

        unset($data['image']);

        $komoditas->update($data);
        $this->syncProductions($komoditas, $productions);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Komoditas berhasil diperbarui.')]);

        return to_route('admin.komoditas.index');
    }

    public function destroy(Commodity $komoditas): RedirectResponse
    {
        if ($komoditas->image_path) {
            Storage::disk('public')->delete($komoditas->image_path);
        }

        $komoditas->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Komoditas berhasil dihapus.')]);

        return to_route('admin.komoditas.index');
    }

    /**
     * Replace all production rows for the given commodity.
     *
     * @param  array<int, array{year: int, harvest_area: mixed, production: mixed, productivity: mixed}>  $productions
     */
    private function syncProductions(Commodity $commodity, array $productions): void
    {
        $commodity->productions()->delete();

        if (! empty($productions)) {
            $commodity->productions()->createMany($productions);
        }
    }
}
