import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { Document, Paginated } from '@/types';

type Props = {
    documents: Paginated<Document>;
};

const formatSize = (bytes: number) => {
    if (!bytes) {
        return '-';
    }
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(0)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function DokumenIndex({ documents }: Props) {
    return (
        <>
            <Head title="Dokumen" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Dokumen
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola dokumen dan unduhan publik.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.dokumen.create().url}>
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
                                    <th className="p-3 font-medium">
                                        Kategori
                                    </th>
                                    <th className="p-3 font-medium">Ukuran</th>
                                    <th className="p-3 font-medium">Unduhan</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {documents.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada dokumen.
                                        </td>
                                    </tr>
                                )}
                                {documents.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="max-w-sm p-3 font-medium">
                                            {item.title}
                                        </td>
                                        <td className="p-3">
                                            <Badge variant="secondary">
                                                {item.category}
                                            </Badge>
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {formatSize(item.file_size)}
                                        </td>
                                        <td className="p-3">
                                            {item.downloads}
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
                                                            admin.dokumen.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.dokumen.destroy(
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

                <DataPagination links={documents.links} />
            </div>
        </>
    );
}

DokumenIndex.layout = {
    breadcrumbs: [{ title: 'Dokumen', href: admin.dokumen.index().url }],
};
