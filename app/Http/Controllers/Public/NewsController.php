<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(Request $request): Response
    {
        $news = News::published()
            ->when($request->string('q')->toString(), function ($query, string $term) {
                $query->where(function ($q) use ($term) {
                    $q->where('title', 'like', "%{$term}%")
                        ->orWhere('excerpt', 'like', "%{$term}%")
                        ->orWhere('body', 'like', "%{$term}%");
                });
            })
            ->when($request->string('category')->toString(), fn ($query, string $cat) => $query->where('category', $cat))
            ->latest('published_at')
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('public/berita/index', [
            'news' => $news,
            'categories' => News::published()->distinct()->orderBy('category')->pluck('category'),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'category' => $request->string('category')->toString(),
            ],
        ]);
    }

    public function show(News $news): Response
    {
        abort_unless($news->is_published, 404);

        $news->increment('views');

        return Inertia::render('public/berita/show', [
            'item' => $news->load('author:id,name'),
            'related' => News::published()
                ->where('id', '!=', $news->id)
                ->where('category', $news->category)
                ->latest('published_at')
                ->take(3)
                ->get(),
        ]);
    }
}
