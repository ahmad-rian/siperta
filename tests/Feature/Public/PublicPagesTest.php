<?php

use App\Models\Announcement;
use App\Models\Commodity;
use App\Models\CommodityProduction;
use App\Models\Document;
use App\Models\GalleryItem;
use App\Models\News;
use App\Models\OrganizationMember;
use App\Models\WorkProgram;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('home page renders', function () {
    News::factory()->count(3)->create();
    Commodity::factory()->has(CommodityProduction::factory()->count(2), 'productions')->create();
    Announcement::factory()->count(2)->create();
    WorkProgram::factory()->count(2)->create();
    GalleryItem::factory()->count(2)->create();

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/home'));
});

test('profil page renders', function () {
    $this->get(route('profil'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/profil'));
});

test('visi-misi page renders', function () {
    $this->get(route('visi-misi'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/visi-misi'));
});

test('struktur page renders', function () {
    OrganizationMember::factory()->count(3)->create();

    $this->get(route('struktur'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/struktur'));
});

test('berita index renders', function () {
    News::factory()->count(3)->create();

    $this->get(route('berita.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/berita/index'));
});

test('galeri index renders', function () {
    GalleryItem::factory()->count(3)->create();

    $this->get(route('galeri.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/galeri'));
});

test('komoditas index renders', function () {
    Commodity::factory()->has(CommodityProduction::factory()->count(2), 'productions')->create();

    $this->get(route('komoditas.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/komoditas/index'));
});

test('program index renders', function () {
    WorkProgram::factory()->count(3)->create();

    $this->get(route('program.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/program-kerja'));
});

test('pengumuman index renders', function () {
    Announcement::factory()->count(3)->create();

    $this->get(route('pengumuman.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/pengumuman/index'));
});

test('dokumen index renders', function () {
    Document::factory()->count(3)->create();

    $this->get(route('dokumen.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/dokumen'));
});

test('kontak index renders', function () {
    $this->get(route('kontak.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/kontak'));
});

test('berita show renders and increments views', function () {
    $news = News::factory()->create(['views' => 10]);

    $this->get(route('berita.show', $news->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/berita/show'));

    expect($news->fresh()->views)->toBe(11);
});

test('berita index search filters results', function () {
    News::factory()->create(['title' => 'Panen Raya Padi Sumsel']);
    News::factory()->create(['title' => 'Distribusi Pupuk Bersubsidi']);

    $this->get(route('berita.index', ['q' => 'Panen Raya']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('public/berita/index')
            ->has('news.data', 1)
            ->where('news.data.0.title', 'Panen Raya Padi Sumsel')
        );
});

test('komoditas show renders', function () {
    $commodity = Commodity::factory()
        ->has(CommodityProduction::factory()->count(3), 'productions')
        ->create();

    $this->get(route('komoditas.show', $commodity->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('public/komoditas/show'));
});

test('kontak store accepts valid data', function () {
    $response = $this->post(route('kontak.store'), [
        'name' => 'Budi Tani',
        'email' => 'budi@example.com',
        'phone' => '0811222333',
        'subject' => 'Permohonan Benih',
        'message' => 'Saya ingin mengajukan permohonan bantuan benih padi.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();
    $this->assertDatabaseHas('contact_messages', [
        'email' => 'budi@example.com',
        'subject' => 'Permohonan Benih',
    ]);
});

test('kontak store rejects invalid data', function () {
    $response = $this->post(route('kontak.store'), [
        'name' => 'Budi Tani',
        'email' => '',
        'subject' => 'Hi',
        'message' => '',
    ]);

    $response->assertSessionHasErrors(['email', 'message']);
});
