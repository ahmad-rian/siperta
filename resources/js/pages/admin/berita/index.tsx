import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import admin from '@/routes/admin';
import type { News, Paginated } from '@/types';

type Props = {
    news: Paginated<News>;
    filters: { q: string };
};

export default function BeritaIndex({ news, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');

    const search = (value: string) => {
        setQ(value);
        router.get(
            admin.berita.index().url,
            { q: value },
            { preserveState: true, replace: true, preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Berita" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Berita
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola berita dan artikel.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.berita.create().url}>
                            <FaIcon name="plus" />
                            Tambah
                        </Link>
                    </Button>
                </div>

                <div className="max-w-sm">
                    <Input
                        type="search"
                        placeholder="Cari judul berita..."
                        value={q}
                        onChange={(e) => search(e.target.value)}
                    />
                </div>

                <Card>
                    <CardContent className="overflow-x-auto p-0">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="p-3 font-medium">
                                        Thumbnail
                                    </th>
                                    <th className="p-3 font-medium">Judul</th>
                                    <th className="p-3 font-medium">
                                        Kategori
                                    </th>
                                    <th className="p-3 font-medium">Status</th>
                                    <th className="p-3 font-medium">Views</th>
                                    <th className="p-3 font-medium">Tanggal</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {news.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada berita.
                                        </td>
                                    </tr>
                                )}
                                {news.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="p-3">
                                            {item.thumbnail_url ? (
                                                <img
                                                    src={item.thumbnail_url}
                                                    alt={item.title}
                                                    className="size-12 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex size-12 items-center justify-center rounded bg-muted text-muted-foreground">
                                                    <FaIcon name="image" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="max-w-xs p-3 font-medium">
                                            {item.title}
                                        </td>
                                        <td className="p-3">
                                            <Badge variant="secondary">
                                                {item.category}
                                            </Badge>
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
                                        <td className="p-3">{item.views}</td>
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
                                                            admin.berita.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.berita.destroy(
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

                <DataPagination links={news.links} />
            </div>
        </>
    );
}

BeritaIndex.layout = {
    breadcrumbs: [{ title: 'Berita', href: admin.berita.index().url }],
};
