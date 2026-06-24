<?php

use App\Models\News;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('news index renders', function () {
    News::factory()->count(2)->create();

    $this->get(route('admin.berita.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/berita/index'));
});

test('news can be created', function () {
    $response = $this->post(route('admin.berita.store'), [
        'title' => 'Berita Uji Coba',
        'body' => '<p>Isi berita uji coba.</p>',
        'category' => 'Berita',
        'is_published' => true,
    ]);

    $response->assertRedirect(route('admin.berita.index'));
    $this->assertDatabaseHas('news', [
        'title' => 'Berita Uji Coba',
        'category' => 'Berita',
    ]);
});

test('news creation requires a title', function () {
    $this->post(route('admin.berita.store'), [
        'body' => '<p>Tanpa judul.</p>',
        'category' => 'Berita',
    ])->assertSessionHasErrors('title');
});

test('news can be updated', function () {
    $news = News::factory()->create(['title' => 'Judul Lama']);

    $this->put(route('admin.berita.update', $news), [
        'title' => 'Judul Baru',
        'body' => $news->body,
        'category' => $news->category,
        'is_published' => true,
    ])->assertRedirect(route('admin.berita.index'));

    $this->assertDatabaseHas('news', [
        'id' => $news->id,
        'title' => 'Judul Baru',
    ]);
});

test('news can be deleted', function () {
    $news = News::factory()->create();

    $this->delete(route('admin.berita.destroy', $news))
        ->assertRedirect(route('admin.berita.index'));

    $this->assertDatabaseMissing('news', ['id' => $news->id]);
});
