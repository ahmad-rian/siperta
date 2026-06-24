<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        $messages = ContactMessage::when($request->string('q')->toString(), fn ($query, string $term) => $query->where('name', 'like', "%{$term}%")->orWhere('subject', 'like', "%{$term}%"))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('admin/pesan/index', [
            'messages' => $messages,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function show(ContactMessage $pesan): Response
    {
        $pesan->update(['is_read' => true]);

        return Inertia::render('admin/pesan/show', [
            'item' => $pesan,
        ]);
    }

    public function markRead(ContactMessage $pesan): RedirectResponse
    {
        $pesan->update(['is_read' => true]);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pesan ditandai sudah dibaca.')]);

        return back();
    }

    public function destroy(ContactMessage $pesan): RedirectResponse
    {
        $pesan->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pesan berhasil dihapus.')]);

        return to_route('admin.pesan.index');
    }
}
