<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('settings edit page renders for admin', function () {
    $this->actingAs(User::factory()->superAdmin()->create());

    $this->get(route('admin.profil.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/profil'));
});

test('settings can be updated', function () {
    $this->actingAs(User::factory()->superAdmin()->create());

    $this->put(route('admin.profil.update'), [
        'site_name' => 'SIPERTA Uji Coba',
        'hero_title' => 'Selamat Datang',
        'hero_subtitle' => 'Subjudul hero.',
        'profil_sejarah' => 'Sejarah dinas.',
        'profil_tupoksi' => 'Tupoksi dinas.',
        'profil_visi' => 'Visi dinas.',
        'profil_misi' => ['Misi pertama', 'Misi kedua'],
        'kontak_alamat' => 'Jl. Pertanian No. 1',
        'kontak_telepon' => '021-1234567',
        'kontak_email' => 'info@siperta.test',
        'kontak_maps' => 'https://maps.example.com',
        'kontak_facebook' => 'https://facebook.com/siperta',
        'kontak_instagram' => 'https://instagram.com/siperta',
        'kontak_youtube' => 'https://youtube.com/siperta',
    ])->assertRedirect(route('admin.profil.edit'));

    $this->assertDatabaseHas('settings', [
        'key' => 'site_name',
        'value' => 'SIPERTA Uji Coba',
    ]);

    $this->assertDatabaseHas('settings', [
        'key' => 'profil_misi',
        'value' => json_encode(['Misi pertama', 'Misi kedua']),
    ]);
});

test('guests cannot access settings edit page', function () {
    $this->get(route('admin.profil.edit'))
        ->assertRedirect(route('login'));
});
