<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('guests are redirected to login from the dashboard', function () {
    $this->get(route('admin.dashboard'))
        ->assertRedirect(route('login'));
});

test('admin can access the dashboard', function () {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->get(route('admin.dashboard'))
        ->assertOk();
});

test('admin cannot access user management', function () {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->get(route('admin.users.index'))
        ->assertForbidden();
});

test('superadmin can access user management', function () {
    $superadmin = User::factory()->superAdmin()->create();

    $this->actingAs($superadmin)
        ->get(route('admin.users.index'))
        ->assertOk();
});

test('admin can access news management', function () {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->get(route('admin.berita.index'))
        ->assertOk();
});
