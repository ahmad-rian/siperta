import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { Paginated, User } from '@/types';

type Props = {
    users: Paginated<User>;
};

export default function UsersIndex({ users }: Props) {
    return (
        <>
            <Head title="Pengguna" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Pengguna
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola akun admin.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.users.create().url}>
                            <FaIcon name="plus" />
                            Tambah
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardContent className="overflow-x-auto p-0">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="p-3 font-medium">Nama</th>
                                    <th className="p-3 font-medium">Email</th>
                                    <th className="p-3 font-medium">Role</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada pengguna.
                                        </td>
                                    </tr>
                                )}
                                {users.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="p-3 font-medium">
                                            {item.name}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {item.email}
                                        </td>
                                        <td className="p-3">
                                            <Badge
                                                className={
                                                    item.role === 'superadmin'
                                                        ? 'bg-emerald-600'
                                                        : 'bg-sky-600'
                                                }
                                            >
                                                {item.role}
                                            </Badge>
                                        </td>
                                        <td className="p-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button
                                                    asChild
                                                    variant="ghost"
                                                    size="icon"
                                                >
                                                    <Link
                                                        href={
                                                            admin.users.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.users.destroy(
                                                            item,
                                                        ).url
                                                    }
                                                    trigger={
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                        >
                                                            <FaIcon name="trash" />
                                                        </Button>
                                                    }
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>

                <DataPagination links={users.links} />
            </div>
        </>
    );
}

UsersIndex.layout = {
    breadcrumbs: [{ title: 'Pengguna', href: admin.users.index().url }],
};
