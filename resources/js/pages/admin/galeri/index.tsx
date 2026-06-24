import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { GalleryItem, Paginated } from '@/types';

type Props = {
    items: Paginated<GalleryItem>;
};

export default function GaleriIndex({ items }: Props) {
    return (
        <>
            <Head title="Galeri" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Galeri
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola foto galeri kegiatan.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.galeri.create().url}>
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
                                    <th className="p-3 font-medium">Gambar</th>
                                    <th className="p-3 font-medium">Judul</th>
                                    <th className="p-3 font-medium">
                                        Kategori
                                    </th>
                                    <th className="p-3 font-medium">Urutan</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada foto.
                                        </td>
                                    </tr>
                                )}
                                {items.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="p-3">
                                            {item.image_url ? (
                                                <img
                                                    src={item.image_url}
                                                    alt={item.title}
                                                    className="size-12 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex size-12 items-center justify-center rounded bg-muted text-muted-foreground">
                                                    <FaIcon name="image" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-3 font-medium">
                                            {item.title}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {item.category ?? '-'}
                                        </td>
                                        <td className="p-3">
                                            {item.sort_order}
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
                                                            admin.galeri.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.galeri.destroy(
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

                <DataPagination links={items.links} />
            </div>
        </>
    );
}

GaleriIndex.layout = {
    breadcrumbs: [{ title: 'Galeri', href: admin.galeri.index().url }],
};
