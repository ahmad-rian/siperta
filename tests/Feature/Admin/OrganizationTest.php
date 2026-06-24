<?php

use App\Models\OrganizationMember;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('organization index renders', function () {
    OrganizationMember::factory()->count(2)->create();

    $this->get(route('admin.struktur.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/struktur/index'));
});

test('organization member can be created', function () {
    $this->post(route('admin.struktur.store'), [
        'name' => 'Budi Santoso',
        'position' => 'Kepala Dinas',
        'nip' => '198001012005011001',
        'parent_id' => null,
        'level' => 1,
        'sort_order' => 1,
    ])->assertRedirect(route('admin.struktur.index'));

    $this->assertDatabaseHas('organization_members', [
        'name' => 'Budi Santoso',
        'position' => 'Kepala Dinas',
    ]);
});

test('organization member can be created with a photo', function () {
    Storage::fake('public');

    $this->post(route('admin.struktur.store'), [
        'name' => 'Siti Aminah',
        'position' => 'Sekretaris',
        'level' => 2,
        'sort_order' => 1,
        'photo' => UploadedFile::fake()->image('photo.jpg'),
    ])->assertRedirect(route('admin.struktur.index'));

    $member = OrganizationMember::firstWhere('name', 'Siti Aminah');
    expect($member->photo_path)->not->toBeNull();
    Storage::disk('public')->assertExists($member->photo_path);
});

test('organization member creation requires a name', function () {
    $this->post(route('admin.struktur.store'), [
        'position' => 'Staf',
    ])->assertSessionHasErrors('name');
});

test('organization member can be updated', function () {
    $member = OrganizationMember::factory()->create(['name' => 'Nama Lama']);

    $this->put(route('admin.struktur.update', $member), [
        'name' => 'Nama Baru',
        'position' => $member->position,
        'level' => $member->level,
    ])->assertRedirect(route('admin.struktur.index'));

    $this->assertDatabaseHas('organization_members', [
        'id' => $member->id,
        'name' => 'Nama Baru',
    ]);
});

test('organization member can be deleted', function () {
    $member = OrganizationMember::factory()->create();

    $this->delete(route('admin.struktur.destroy', $member))
        ->assertRedirect(route('admin.struktur.index'));

    $this->assertDatabaseMissing('organization_members', ['id' => $member->id]);
});
