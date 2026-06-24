import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { DeleteConfirmDialog } from '@/components/admin/delete-confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { ContactMessage, Paginated } from '@/types';

type Props = {
    messages: Paginated<ContactMessage>;
};

export default function PesanIndex({ messages }: Props) {
    return (
        <>
            <Head title="Pesan Masuk" />
            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Pesan Masuk
                    </h1>
                    <p className="text-muted-foreground">
                        Pesan dari formulir kontak publik.
                    </p>
                </div>

                <Card>
                    <CardContent className="overflow-x-auto p-0">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="p-3 font-medium">Nama</th>
                                    <th className="p-3 font-medium">Email</th>
                                    <th className="p-3 font-medium">Subjek</th>
                                    <th className="p-3 font-medium">Status</th>
                                    <th className="p-3 font-medium">Tanggal</th>
                                    <th className="p-3 text-right font-medium">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {messages.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="p-6 text-center text-muted-foreground"
                                        >
                                            Belum ada pesan.
                                        </td>
                                    </tr>
                                )}
                                {messages.data.map((item) => (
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
                                        <td className="max-w-xs truncate p-3">
                                            {item.subject}
                                        </td>
                                        <td className="p-3">
                                            {item.is_read ? (
                                                <Badge variant="outline">
                                                    Dibaca
                                                </Badge>
                                            ) : (
                                                <Badge className="bg-emerald-600">
                                                    Baru
                                                </Badge>
                                            )}
                                        </td>
                                        <td className="p-3 text-muted-foreground">
                                            {new Date(
                                                item.created_at,
                                            ).toLocaleDateString('id-ID')}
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
                                                            admin.pesan.show(
                                                                item,
                                                            ).url
                                                        }
                                                    >
                                                        <FaIcon name="eye" />
                                                    </Link>
                                                </Button>
                                                <DeleteConfirmDialog
                                                    action={
                                                        admin.pesan.destroy(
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

                <DataPagination links={messages.links} />
            </div>
        </>
    );
}

PesanIndex.layout = {
    breadcrumbs: [{ title: 'Pesan Masuk', href: admin.pesan.index().url }],
};
