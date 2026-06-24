<?php

use App\Models\Announcement;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('announcement index renders', function () {
    Announcement::factory()->count(2)->create();

    $this->get(route('admin.pengumuman.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/pengumuman/index'));
});

test('announcement can be created', function () {
    $this->post(route('admin.pengumuman.store'), [
        'title' => 'Pengumuman Uji Coba',
        'body' => '<p>Isi pengumuman uji coba.</p>',
        'is_pinned' => true,
        'is_published' => true,
        'published_at' => '2026-06-24',
    ])->assertRedirect(route('admin.pengumuman.index'));

    $this->assertDatabaseHas('announcements', [
        'title' => 'Pengumuman Uji Coba',
    ]);
});

test('announcement creation requires a title', function () {
    $this->post(route('admin.pengumuman.store'), [
        'body' => '<p>Tanpa judul.</p>',
    ])->assertSessionHasErrors('title');
});

test('announcement can be updated', function () {
    $announcement = Announcement::factory()->create(['title' => 'Judul Lama']);

    $this->put(route('admin.pengumuman.update', $announcement), [
        'title' => 'Judul Baru',
        'body' => $announcement->body,
        'is_published' => true,
    ])->assertRedirect(route('admin.pengumuman.index'));

    $this->assertDatabaseHas('announcements', [
        'id' => $announcement->id,
        'title' => 'Judul Baru',
    ]);
});

test('announcement can be deleted', function () {
    $announcement = Announcement::factory()->create();

    $this->delete(route('admin.pengumuman.destroy', $announcement))
        ->assertRedirect(route('admin.pengumuman.index'));

    $this->assertDatabaseMissing('announcements', ['id' => $announcement->id]);
});
