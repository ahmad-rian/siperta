<?php

use App\Models\Document;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('document index renders', function () {
    Document::factory()->count(2)->create();

    $this->get(route('admin.dokumen.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/dokumen/index'));
});

test('document can be created with an uploaded file', function () {
    Storage::fake('public');

    $this->post(route('admin.dokumen.store'), [
        'title' => 'Laporan Tahunan',
        'category' => 'Laporan',
        'file' => UploadedFile::fake()->create('laporan.pdf', 100, 'application/pdf'),
    ])->assertRedirect(route('admin.dokumen.index'));

    $document = Document::firstWhere('title', 'Laporan Tahunan');
    expect($document)->not->toBeNull();
    Storage::disk('public')->assertExists($document->file_path);
});

test('document can be updated', function () {
    $document = Document::factory()->create(['title' => 'Lama']);

    $this->put(route('admin.dokumen.update', $document), [
        'title' => 'Baru',
        'category' => $document->category,
    ])->assertRedirect(route('admin.dokumen.index'));

    $this->assertDatabaseHas('documents', [
        'id' => $document->id,
        'title' => 'Baru',
    ]);
});

test('document can be deleted', function () {
    $document = Document::factory()->create();

    $this->delete(route('admin.dokumen.destroy', $document))
        ->assertRedirect(route('admin.dokumen.index'));

    $this->assertDatabaseMissing('documents', ['id' => $document->id]);
});
