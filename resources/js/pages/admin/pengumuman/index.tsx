import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { Announcement, Paginated } from '@/types';

type Props = {
    announcements: Paginated<Announcement>;
};

export default function PengumumanIndex({ announcements }: Props) {
    return (
        <>
            <Head title="Pengumuman" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Pengumuman
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola pengumuman resmi.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.pengumuman.create().url}>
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
                                    <th className="p-3 font-medium">Judul</th>
                                    <th className="p-3 font-medium">Pin</th>
                                    <th className="p-3 font-medium">Status</th>
                                    <th className="p-3 font-medium">Tanggal</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {announcements.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada pengumuman.
                                        </td>
                                    </tr>
                                )}
                                {announcements.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="max-w-sm p-3 font-medium">
                                            {item.title}
                                        </td>
                                        <td className="p-3">
                                            {item.is_pinned ? (
                                                <Badge className="bg-amber-500">
                                                    <FaIcon name="thumbtack" />{' '}
                                                    Pinned
                                                </Badge>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    -
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-3">
                                            {item.is_published ? (
                                                <Badge className="bg-emerald-600">
                                                    Published
                                                </Badge>
                                            ) : (
                                                <Badge variant="outline">
                                                    Draft
                                                </Badge>
                                            )}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {item.published_at
                                                ? new Date(
                                                      item.published_at,
                                                  ).toLocaleDateString('id-ID')
                                                : '-'}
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
                                                            admin.pengumuman.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.pengumuman.destroy(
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

                <DataPagination links={announcements.links} />
            </div>
        </>
    );
}

PengumumanIndex.layout = {
    breadcrumbs: [{ title: 'Pengumuman', href: admin.pengumuman.index().url }],
};
