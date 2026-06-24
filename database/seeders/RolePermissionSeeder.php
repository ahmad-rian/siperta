<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * The application permissions grouped by domain.
     *
     * @var array<int, string>
     */
    public const PERMISSIONS = [
        'kelola berita',
        'kelola galeri',
        'kelola komoditas',
        'kelola program',
        'kelola pengumuman',
        'kelola struktur',
        'kelola dokumen',
        'kelola pesan',
        'kelola pengaturan',
        'kelola pengguna',
        'kelola role',
    ];

    /**
     * Permissions granted to a regular admin (content management only).
     *
     * @var array<int, string>
     */
    public const ADMIN_PERMISSIONS = [
        'kelola berita',
        'kelola galeri',
        'kelola komoditas',
        'kelola program',
        'kelola pengumuman',
        'kelola struktur',
        'kelola dokumen',
        'kelola pesan',
    ];

    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach (self::PERMISSIONS as $name) {
            Permission::findOrCreate($name, 'web');
        }

        $superAdmin = Role::findOrCreate(UserRole::SuperAdmin->value, 'web');
        $superAdmin->syncPermissions(self::PERMISSIONS);

        $admin = Role::findOrCreate(UserRole::Admin->value, 'web');
        $admin->syncPermissions(self::ADMIN_PERMISSIONS);

        // Sync each user's spatie role with their role column.
        User::query()->get()->each(function (User $user): void {
            $user->syncRoles([$user->role->value]);
        });
    }
}
