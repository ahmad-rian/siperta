<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactMessageRequest;
use App\Models\ContactMessage;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('public/kontak', [
            'contact' => [
                'alamat' => Setting::get('kontak_alamat'),
                'telepon' => Setting::get('kontak_telepon'),
                'email' => Setting::get('kontak_email'),
                'maps' => Setting::get('kontak_maps'),
                'facebook' => Setting::get('kontak_facebook'),
                'instagram' => Setting::get('kontak_instagram'),
                'youtube' => Setting::get('kontak_youtube'),
            ],
        ]);
    }

    public function store(ContactMessageRequest $request): RedirectResponse
    {
        ContactMessage::create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pesan Anda berhasil dikirim. Terima kasih!')]);

        return back();
    }
}
