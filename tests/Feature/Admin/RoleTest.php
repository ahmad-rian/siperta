<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->superAdmin = User::factory()->superAdmin()->create();
});

test('roles index renders for super admin', function () {
    $this->actingAs($this->superAdmin)
        ->get(route('admin.roles.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/roles/index'));
});

test('admin cannot access roles', function () {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->get(route('admin.roles.index'))
        ->assertForbidden();
});

test('a role can be created with permissions', function () {
    Permission::findOrCreate('kelola berita', 'web');

    $this->actingAs($this->superAdmin)
        ->post(route('admin.roles.store'), [
            'name' => 'editor',
            'permissions' => ['kelola berita'],
        ])
        ->assertRedirect(route('admin.roles.index'));

    expect(Role::where('name', 'editor')->exists())->toBeTrue();
    expect(Role::findByName('editor', 'web')->hasPermissionTo('kelola berita'))->toBeTrue();
});

test('a role can be updated', function () {
    $role = Role::findOrCreate('editor', 'web');

    $this->actingAs($this->superAdmin)
        ->put(route('admin.roles.update', $role), [
            'name' => 'penyunting',
            'permissions' => [],
        ])
        ->assertRedirect(route('admin.roles.index'));

    expect(Role::where('name', 'penyunting')->exists())->toBeTrue();
});

test('a non-protected role can be deleted', function () {
    $role = Role::findOrCreate('editor', 'web');

    $this->actingAs($this->superAdmin)
        ->delete(route('admin.roles.destroy', $role))
        ->assertRedirect(route('admin.roles.index'));

    expect(Role::where('name', 'editor')->exists())->toBeFalse();
});

test('a protected core role cannot be deleted', function () {
    $role = Role::findOrCreate('superadmin', 'web');

    $this->actingAs($this->superAdmin)
        ->delete(route('admin.roles.destroy', $role));

    expect(Role::where('name', 'superadmin')->exists())->toBeTrue();
});
