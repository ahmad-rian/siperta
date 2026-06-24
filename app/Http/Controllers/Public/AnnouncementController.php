<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Inertia\Inertia;
use Inertia\Response;

class AnnouncementController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('public/pengumuman/index', [
            'announcements' => Announcement::published()
                ->orderByDesc('is_pinned')
                ->latest('published_at')
                ->paginate(10),
        ]);
    }

    public function show(Announcement $announcement): Response
    {
        abort_unless($announcement->is_published, 404);

        return Inertia::render('public/pengumuman/show', [
            'item' => $announcement,
        ]);
    }
}
