import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { Paginated, WorkProgram } from '@/types';

type Props = {
    programs: Paginated<WorkProgram>;
};

const rupiah = (value: string | number | null) =>
    value == null
        ? '-'
        : new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              maximumFractionDigits: 0,
          }).format(Number(value));

const STATUS_COLORS: Record<string, string> = {
    perencanaan: 'bg-sky-600',
    berjalan: 'bg-amber-500',
    selesai: 'bg-emerald-600',
};

export default function ProgramIndex({ programs }: Props) {
    return (
        <>
            <Head title="Program Kerja" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Program Kerja
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola program kerja dinas.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={admin.program.create().url}>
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
                                    <th className="p-3 font-medium">Tahun</th>
                                    <th className="p-3 font-medium">Status</th>
                                    <th className="p-3 font-medium">
                                        Unggulan
                                    </th>
                                    <th className="p-3 font-medium">
                                        Anggaran
                                    </th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {programs.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada program kerja.
                                        </td>
                                    </tr>
                                )}
                                {programs.data.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-muted/40"
                                    >
                                        <td className="max-w-sm p-3 font-medium">
                                            {item.title}
                                        </td>
                                        <td className="p-3">{item.year}</td>
                                        <td className="p-3">
                                            <Badge
                                                className={
                                                    STATUS_COLORS[
                                                        item.status
                                                    ] ?? ''
                                                }
                                            >
                                                <span className="capitalize">
                                                    {item.status}
                                                </span>
                                            </Badge>
                                        </td>
                                        <td className="p-3">
                                            {item.is_featured ? (
                                                <Badge className="bg-amber-500">
                                                    <FaIcon name="star" />{' '}
                                                    Unggulan
                                                </Badge>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    -
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {rupiah(item.budget)}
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
                                                            admin.program.edit(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="pen" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.program.destroy(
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

                <DataPagination links={programs.links} />
            </div>
        </>
    );
}

ProgramIndex.layout = {
    breadcrumbs: [{ title: 'Program Kerja', href: admin.program.index().url }],
};
