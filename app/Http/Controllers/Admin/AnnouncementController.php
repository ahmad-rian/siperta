<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AnnouncementRequest;
use App\Models\Announcement;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AnnouncementController extends Controller
{
    public function index(Request $request): Response
    {
        $announcements = Announcement::when($request->string('q')->toString(), fn ($query, string $term) => $query->where('title', 'like', "%{$term}%"))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/pengumuman/index', [
            'announcements' => $announcements,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/pengumuman/form');
    }

    public function store(AnnouncementRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('attachment')) {
            $data['attachment_path'] = $request->file('attachment')->store('announcements', 'public');
        }

        unset($data['attachment']);

        if (! empty($data['is_published']) && empty($data['published_at'])) {
            $data['published_at'] = now();
        }

        Announcement::create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pengumuman berhasil ditambahkan.')]);

        return to_route('admin.pengumuman.index');
    }

    public function edit(Announcement $pengumuman): Response
    {
        return Inertia::render('admin/pengumuman/form', [
            'item' => $pengumuman,
        ]);
    }

    public function update(AnnouncementRequest $request, Announcement $pengumuman): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('attachment')) {
            if ($pengumuman->attachment_path) {
                Storage::disk('public')->delete($pengumuman->attachment_path);
            }
            $data['attachment_path'] = $request->file('attachment')->store('announcements', 'public');
        }

        unset($data['attachment']);

        if (! empty($data['is_published']) && empty($data['published_at']) && ! $pengumuman->published_at) {
            $data['published_at'] = now();
        }

        $pengumuman->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pengumuman berhasil diperbarui.')]);

        return to_route('admin.pengumuman.index');
    }

    public function destroy(Announcement $pengumuman): RedirectResponse
    {
        if ($pengumuman->attachment_path) {
            Storage::disk('public')->delete($pengumuman->attachment_path);
        }

        $pengumuman->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pengumuman berhasil dihapus.')]);

        return to_route('admin.pengumuman.index');
    }
}
