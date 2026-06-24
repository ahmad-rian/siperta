import { Head, Link } from '@inertiajs/react';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';

type RoleRow = {
    id: number;
    name: string;
    permissions_count: number;
    users_count: number;
    is_protected: boolean;
};

export default function RolesIndex({ roles }: { roles: RoleRow[] }) {
    return (
        <>
            <Head title="Role & Akses" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Role &amp; Akses</h1>
                        <p className="text-muted-foreground">Kelola peran dan hak akses pengguna sistem.</p>
                    </div>
                    <Button asChild>
                        <Link href={admin.roles.create()}>
                            <FaIcon name="plus" className="mr-1.5 size-3.5" />
                            Tambah Role
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardContent className="overflow-x-auto p-0">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="px-4 py-3 font-medium">Nama Role</th>
                                    <th className="px-4 py-3 font-medium">Jumlah Izin</th>
                                    <th className="px-4 py-3 font-medium">Pengguna</th>
                                    <th className="px-4 py-3 text-right font-medium">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {roles.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                                            Belum ada role.
                                        </td>
                                    </tr>
                                )}
                                {roles.map((role) => (
                                    <tr key={role.id} className="border-b hover:bg-muted/40">
                                        <td className="px-4 py-3">
                                            <span className="flex items-center gap-2 font-medium capitalize">
                                                <FaIcon name="shield-halved" className="size-3.5 text-primary" />
                                                {role.name}
                                                {role.is_protected && <Badge variant="secondary">Inti</Badge>}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">{role.permissions_count} izin</td>
                                        <td className="px-4 py-3">{role.users_count} pengguna</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button asChild variant="ghost" size="icon">
                                                    <Link href={admin.roles.edit(role.id)}>
                                                        <FaIcon name="pen" className="size-3.5" />
                                                    </Link>
                                                </Button>
                                                {!role.is_protected && (
                                                    <DeleteConfirmDialog
                                                        action={admin.roles.destroy(role.id).url}
                                                        title={`Hapus role ${role.name}?`}
                                                        trigger={
                                                            <Button variant="ghost" size="icon">
                                                                <FaIcon name="trash" className="size-3.5 text-destructive" />
                                                            </Button>
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

RolesIndex.layout = {
    breadcrumbs: [{ title: 'Role & Akses', href: admin.roles.index().url }],
};
