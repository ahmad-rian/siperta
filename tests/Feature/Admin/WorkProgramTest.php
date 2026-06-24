<?php

use App\Models\User;
use App\Models\WorkProgram;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('work program index renders', function () {
    WorkProgram::factory()->count(2)->create();

    $this->get(route('admin.program.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/program-kerja/index'));
});

test('work program can be created', function () {
    $this->post(route('admin.program.store'), [
        'title' => 'Program Uji Coba',
        'description' => 'Deskripsi program uji coba.',
        'icon' => 'leaf',
        'year' => 2026,
        'budget' => 150000000,
        'status' => 'berjalan',
        'sort_order' => 1,
        'is_featured' => true,
    ])->assertRedirect(route('admin.program.index'));

    $this->assertDatabaseHas('work_programs', [
        'title' => 'Program Uji Coba',
        'status' => 'berjalan',
    ]);
});

test('work program creation requires a title', function () {
    $this->post(route('admin.program.store'), [
        'description' => 'Tanpa judul.',
        'year' => 2026,
        'status' => 'perencanaan',
    ])->assertSessionHasErrors('title');
});

test('work program can be updated', function () {
    $program = WorkProgram::factory()->create(['title' => 'Judul Lama']);

    $this->put(route('admin.program.update', $program), [
        'title' => 'Judul Baru',
        'description' => $program->description,
        'year' => $program->year,
        'status' => 'selesai',
    ])->assertRedirect(route('admin.program.index'));

    $this->assertDatabaseHas('work_programs', [
        'id' => $program->id,
        'title' => 'Judul Baru',
        'status' => 'selesai',
    ]);
});

test('work program can be deleted', function () {
    $program = WorkProgram::factory()->create();

    $this->delete(route('admin.program.destroy', $program))
        ->assertRedirect(route('admin.program.index'));

    $this->assertDatabaseMissing('work_programs', ['id' => $program->id]);
});
