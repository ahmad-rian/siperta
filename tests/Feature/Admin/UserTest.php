<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->superadmin = User::factory()->superAdmin()->create();
    $this->actingAs($this->superadmin);
});

test('user index renders', function () {
    User::factory()->count(2)->create();

    $this->get(route('admin.users.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/users/index'));
});

test('user can be created', function () {
    $this->post(route('admin.users.store'), [
        'name' => 'Petugas Baru',
        'email' => 'petugas@example.com',
        'role' => 'admin',
        'password' => 'secret123',
        'password_confirmation' => 'secret123',
    ])->assertRedirect(route('admin.users.index'));

    $this->assertDatabaseHas('users', [
        'email' => 'petugas@example.com',
        'role' => 'admin',
    ]);
});

test('user can be updated', function () {
    $user = User::factory()->create(['name' => 'Lama']);

    $this->put(route('admin.users.update', $user), [
        'name' => 'Baru',
        'email' => $user->email,
        'role' => 'superadmin',
    ])->assertRedirect(route('admin.users.index'));

    $this->assertDatabaseHas('users', [
        'id' => $user->id,
        'name' => 'Baru',
        'role' => 'superadmin',
    ]);
});

test('user can be deleted', function () {
    $user = User::factory()->create();

    $this->delete(route('admin.users.destroy', $user))
        ->assertRedirect(route('admin.users.index'));

    $this->assertDatabaseMissing('users', ['id' => $user->id]);
});

test('superadmin cannot delete their own account', function () {
    $this->delete(route('admin.users.destroy', $this->superadmin));

    $this->assertDatabaseHas('users', ['id' => $this->superadmin->id]);
});
