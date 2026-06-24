import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { Commodity, Paginated } from '@/types';

type Props = {
    commodities: Paginated<Commodity>;
};

export default function KomoditasIndex({ commodities }: Props) {
    return (
        <>
            <Head title="Komoditas" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Komoditas
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola data komoditas dan produksinya.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.komoditas.create().url}>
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
                                    <th className="p-3 font-medium">Jenis</th>
                                    <th className="p-3 font-medium">Satuan</th>
                                    <th className="p-3 font-medium">
                                        Jumlah Data
                                    </th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {commodities.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada komoditas.
                                        </td>
                                    </tr>
                                )}
                                {commodities.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="p-3 font-medium">
                                            {item.name}
                                        </td>
                                        <td className="p-3">
                                            <Badge variant="secondary">
                                                {item.type}
                                            </Badge>
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {item.unit}
                                        </td>
                                        <td className="p-3">
                                            {item.productions_count ?? 0}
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
                                                            admin.komoditas.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.komoditas.destroy(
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

                <DataPagination links={commodities.links} />
            </div>
        </>
    );
}

KomoditasIndex.layout = {
    breadcrumbs: [{ title: 'Komoditas', href: admin.komoditas.index().url }],
};
