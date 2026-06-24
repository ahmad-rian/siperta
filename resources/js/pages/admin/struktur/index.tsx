import { Head, Link } from '@inertiajs/react';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { OrganizationMember } from '@/types';

type Props = {
    members: OrganizationMember[];
};

export default function StrukturIndex({ members }: Props) {
    return (
        <>
            <Head title="Struktur Organisasi" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Struktur Organisasi
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola anggota struktur organisasi.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.struktur.create().url}>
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
                                    <th className="p-3 font-medium">Foto</th>
                                    <th className="p-3 font-medium">Nama</th>
                                    <th className="p-3 font-medium">Jabatan</th>
                                    <th className="p-3 font-medium">NIP</th>
                                    <th className="p-3 font-medium">Level</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {members.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada anggota.
                                        </td>
                                    </tr>
                                )}
                                {members.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="p-3">
                                            {item.photo_url ? (
                                                <img
                                                    src={item.photo_url}
                                                    alt={item.name}
                                                    className="size-12 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                                    <FaIcon name="user" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-3 font-medium">
                                            {item.name}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {item.position}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {item.nip ?? '-'}
                                        </td>
                                        <td className="p-3">{item.level}</td>
                                        <td className="p-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button
                                                    asChild
                                                    variant="ghost"
                                                    size="icon"
                                                >
                                                    <Link
                                                        href={
                                                            admin.struktur.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.struktur.destroy(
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
            </div>
        </>
    );
}

StrukturIndex.layout = {
    breadcrumbs: [
        { title: 'Struktur Organisasi', href: admin.struktur.index().url },
    ],
};
