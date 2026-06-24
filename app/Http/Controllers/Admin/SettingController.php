<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('admin/profil', [
            'settings' => [
                'profil_sejarah' => Setting::get('profil_sejarah'),
                'profil_tupoksi' => Setting::get('profil_tupoksi'),
                'profil_visi' => Setting::get('profil_visi'),
                'profil_misi' => json_decode((string) Setting::get('profil_misi', '[]'), true) ?: [],
                'kontak_alamat' => Setting::get('kontak_alamat'),
                'kontak_telepon' => Setting::get('kontak_telepon'),
                'kontak_email' => Setting::get('kontak_email'),
                'kontak_maps' => Setting::get('kontak_maps'),
                'kontak_facebook' => Setting::get('kontak_facebook'),
                'kontak_instagram' => Setting::get('kontak_instagram'),
                'kontak_youtube' => Setting::get('kontak_youtube'),
                'hero_title' => Setting::get('hero_title'),
                'hero_subtitle' => Setting::get('hero_subtitle'),
                'site_name' => Setting::get('site_name'),
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'profil_sejarah' => ['nullable', 'string'],
            'profil_tupoksi' => ['nullable', 'string'],
            'profil_visi' => ['nullable', 'string'],
            'profil_misi' => ['nullable', 'array'],
            'profil_misi.*' => ['nullable', 'string'],
            'kontak_alamat' => ['nullable', 'string'],
            'kontak_telepon' => ['nullable', 'string'],
            'kontak_email' => ['nullable', 'string'],
            'kontak_maps' => ['nullable', 'string'],
            'kontak_facebook' => ['nullable', 'string'],
            'kontak_instagram' => ['nullable', 'string'],
            'kontak_youtube' => ['nullable', 'string'],
            'hero_title' => ['nullable', 'string'],
            'hero_subtitle' => ['nullable', 'string'],
            'site_name' => ['nullable', 'string'],
        ]);

        $groups = [
            'profil_sejarah' => 'profil',
            'profil_tupoksi' => 'profil',
            'profil_visi' => 'profil',
            'profil_misi' => 'profil',
            'kontak_alamat' => 'kontak',
            'kontak_telepon' => 'kontak',
            'kontak_email' => 'kontak',
            'kontak_maps' => 'kontak',
            'kontak_facebook' => 'kontak',
            'kontak_instagram' => 'kontak',
            'kontak_youtube' => 'kontak',
            'hero_title' => 'hero',
            'hero_subtitle' => 'hero',
            'site_name' => 'general',
        ];

        foreach ($groups as $key => $group) {
            $value = $validated[$key] ?? null;

            if ($key === 'profil_misi') {
                $value = json_encode(array_values(array_filter((array) ($value ?? []))));
            }

            Setting::set($key, $value, $group);
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Pengaturan berhasil disimpan.')]);

        return to_route('admin.profil.edit');
    }
}
