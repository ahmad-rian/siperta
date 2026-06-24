<?php

use App\Models\Commodity;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('commodity index renders', function () {
    Commodity::factory()->count(2)->create();

    $this->get(route('admin.komoditas.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/komoditas/index'));
});

test('commodity can be created with productions', function () {
    $this->post(route('admin.komoditas.store'), [
        'name' => 'Padi Uji',
        'type' => 'Pangan',
        'unit' => 'ton',
        'description' => 'Komoditas uji coba.',
        'productions' => [
            ['year' => 2024, 'harvest_area' => 1000, 'production' => 5000, 'productivity' => 50],
            ['year' => 2025, 'harvest_area' => 1100, 'production' => 5500, 'productivity' => 50],
        ],
    ])->assertRedirect(route('admin.komoditas.index'));

    $commodity = Commodity::firstWhere('name', 'Padi Uji');
    expect($commodity)->not->toBeNull();
    expect($commodity->productions()->count())->toBe(2);
    $this->assertDatabaseHas('commodity_productions', [
        'commodity_id' => $commodity->id,
        'year' => 2024,
    ]);
});

test('commodity can be updated', function () {
    $commodity = Commodity::factory()->create(['name' => 'Lama']);

    $this->put(route('admin.komoditas.update', $commodity), [
        'name' => 'Baru',
        'type' => 'Hortikultura',
        'unit' => 'kg',
    ])->assertRedirect(route('admin.komoditas.index'));

    $this->assertDatabaseHas('commodities', [
        'id' => $commodity->id,
        'name' => 'Baru',
        'type' => 'Hortikultura',
    ]);
});

test('commodity can be deleted', function () {
    $commodity = Commodity::factory()->create();

    $this->delete(route('admin.komoditas.destroy', $commodity))
        ->assertRedirect(route('admin.komoditas.index'));

    $this->assertDatabaseMissing('commodities', ['id' => $commodity->id]);
});
