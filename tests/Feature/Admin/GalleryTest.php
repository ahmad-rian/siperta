<?php

use App\Models\GalleryItem;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('gallery index renders', function () {
    GalleryItem::factory()->count(2)->create();

    $this->get(route('admin.galeri.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/galeri/index'));
});

test('gallery item can be created with an uploaded image', function () {
    Storage::fake('public');

    $this->post(route('admin.galeri.store'), [
        'title' => 'Foto Panen',
        'category' => 'Panen',
        'image' => UploadedFile::fake()->image('panen.jpg'),
    ])->assertRedirect(route('admin.galeri.index'));

    $item = GalleryItem::firstWhere('title', 'Foto Panen');
    expect($item)->not->toBeNull();
    Storage::disk('public')->assertExists($item->image_path);
});

test('gallery item can be updated', function () {
    $item = GalleryItem::factory()->create(['title' => 'Lama']);

    $this->put(route('admin.galeri.update', $item), [
        'title' => 'Baru',
        'category' => $item->category,
    ])->assertRedirect(route('admin.galeri.index'));

    $this->assertDatabaseHas('gallery_items', [
        'id' => $item->id,
        'title' => 'Baru',
    ]);
});

test('gallery item can be deleted', function () {
    $item = GalleryItem::factory()->create();

    $this->delete(route('admin.galeri.destroy', $item))
        ->assertRedirect(route('admin.galeri.index'));

    $this->assertDatabaseMissing('gallery_items', ['id' => $item->id]);
});
