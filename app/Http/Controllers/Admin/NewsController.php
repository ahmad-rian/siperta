<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\NewsRequest;
use App\Models\News;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(Request $request): Response
    {
        $news = News::with('author:id,name')
            ->when($request->string('q')->toString(), fn ($query, string $term) => $query->where('title', 'like', "%{$term}%"))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/berita/index', [
            'news' => $news,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/berita/form');
    }

    public function store(NewsRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['user_id'] = $request->user()->id;

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail_path'] = $request->file('thumbnail')->store('news', 'public');
        }

        unset($data['thumbnail']);

        if (! empty($data['is_published']) && empty($data['published_at'])) {
            $data['published_at'] = now();
        }

        News::create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Berita berhasil ditambahkan.')]);

        return to_route('admin.berita.index');
    }

    public function edit(News $news): Response
    {
        return Inertia::render('admin/berita/form', [
            'item' => $news,
        ]);
    }

    public function update(NewsRequest $request, News $news): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('thumbnail')) {
            if ($news->thumbnail_path) {
                Storage::disk('public')->delete($news->thumbnail_path);
            }
            $data['thumbnail_path'] = $request->file('thumbnail')->store('news', 'public');
        }

        unset($data['thumbnail']);

        if (! empty($data['is_published']) && empty($data['published_at']) && ! $news->published_at) {
            $data['published_at'] = now();
        }

        $news->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Berita berhasil diperbarui.')]);

        return to_route('admin.berita.index');
    }

    public function destroy(News $news): RedirectResponse
    {
        if ($news->thumbnail_path) {
            Storage::disk('public')->delete($news->thumbnail_path);
        }

        $news->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Berita berhasil dihapus.')]);

        return to_route('admin.berita.index');
    }
}
