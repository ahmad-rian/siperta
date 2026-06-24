<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\RoleRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    /**
     * Core roles that must not be deleted.
     *
     * @var array<int, string>
     */
    private const PROTECTED_ROLES = ['superadmin', 'admin'];

    public function index(): Response
    {
        return Inertia::render('admin/roles/index', [
            'roles' => Role::query()
                ->withCount(['permissions', 'users'])
                ->orderBy('name')
                ->get()
                ->map(fn (Role $role) => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'permissions_count' => $role->permissions_count,
                    'users_count' => $role->users_count,
                    'is_protected' => in_array($role->name, self::PROTECTED_ROLES, true),
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/roles/form', [
            'permissions' => $this->groupedPermissions(),
        ]);
    }

    public function store(RoleRequest $request): RedirectResponse
    {
        $role = Role::create(['name' => $request->string('name'), 'guard_name' => 'web']);
        $role->syncPermissions($request->input('permissions', []));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Role berhasil ditambahkan.')]);

        return to_route('admin.roles.index');
    }

    public function edit(Role $role): Response
    {
        return Inertia::render('admin/roles/form', [
            'role' => [
                'id' => $role->id,
                'name' => $role->name,
                'permissions' => $role->permissions->pluck('name'),
                'is_protected' => in_array($role->name, self::PROTECTED_ROLES, true),
            ],
            'permissions' => $this->groupedPermissions(),
        ]);
    }

    public function update(RoleRequest $request, Role $role): RedirectResponse
    {
        if (! in_array($role->name, self::PROTECTED_ROLES, true)) {
            $role->update(['name' => $request->string('name')]);
        }

        $role->syncPermissions($request->input('permissions', []));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Role berhasil diperbarui.')]);

        return to_route('admin.roles.index');
    }

    public function destroy(Role $role): RedirectResponse
    {
        if (in_array($role->name, self::PROTECTED_ROLES, true)) {
            Inertia::flash('toast', ['type' => 'error', 'message' => __('Role inti tidak dapat dihapus.')]);

            return back();
        }

        $role->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Role berhasil dihapus.')]);

        return to_route('admin.roles.index');
    }

    /**
     * All permissions for selection.
     *
     * @return Collection<int, string>
     */
    private function groupedPermissions()
    {
        return Permission::orderBy('name')->pluck('name');
    }
}
