import { Head, Link } from '@inertiajs/react';
import {
    CommodityBarChart,
    ProductionAreaChart,
    TypePieChart,
} from '@/components/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import admin from '@/routes/admin';
import type { ContactMessage } from '@/types';

type Props = {
    stats: {
        news: number;
        gallery: number;
        commodities: number;
        programs: number;
        announcements: number;
        documents: number;
        users: number;
        unreadMessages: number;
    };
    productionByYear: { year: string; total: number }[];
    productionByCommodity: { name: string; total: number }[];
    commodityByType: { type: string; total: number }[];
    programsByStatus: { status: string; total: number }[];
    latestMessages: ContactMessage[];
    latestYear: number;
};

const statCards = [
    {
        key: 'news',
        label: 'Berita',
        icon: 'newspaper',
        color: 'text-emerald-600',
        href: () => admin.berita.index().url,
    },
    {
        key: 'commodities',
        label: 'Komoditas',
        icon: 'wheat-awn',
        color: 'text-amber-600',
        href: () => admin.komoditas.index().url,
    },
    {
        key: 'programs',
        label: 'Program',
        icon: 'bullseye',
        color: 'text-green-600',
        href: () => admin.program.index().url,
    },
    {
        key: 'gallery',
        label: 'Galeri',
        icon: 'images',
        color: 'text-lime-600',
        href: () => admin.galeri.index().url,
    },
    {
        key: 'announcements',
        label: 'Pengumuman',
        icon: 'bullhorn',
        color: 'text-emerald-600',
        href: () => admin.pengumuman.index().url,
    },
    {
        key: 'documents',
        label: 'Dokumen',
        icon: 'file-lines',
        color: 'text-amber-600',
        href: () => admin.dokumen.index().url,
    },
    {
        key: 'users',
        label: 'Pengguna',
        icon: 'users',
        color: 'text-green-600',
        href: () => admin.users.index().url,
    },
    {
        key: 'unreadMessages',
        label: 'Pesan Baru',
        icon: 'envelope',
        color: 'text-yellow-600',
        href: () => admin.pesan.index().url,
    },
] as const;

export default function AdminDashboard({
    stats,
    productionByYear,
    productionByCommodity,
    commodityByType,
    programsByStatus,
    latestMessages,
    latestYear,
}: Props) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        Ringkasan data Dinas Pertanian TPH Provinsi Sumatera
                        Selatan
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {statCards.map((card) => (
                        <Link key={card.key} href={card.href()}>
                            <Card className="transition-shadow hover:shadow-md">
                                <CardContent className="flex items-center gap-4 p-5">
                                    <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                                        <FaIcon
                                            name={card.icon}
                                            className={`size-5 ${card.color}`}
                                        />
                                    </span>
                                    <div>
                                        <p className="text-2xl font-bold">
                                            {stats[card.key]}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {card.label}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>
                                Total Produksi Pertanian per Tahun (ton)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ProductionAreaChart
                                data={productionByYear}
                                xKey="year"
                                yKey="total"
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Komoditas per Jenis</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <TypePieChart
                                data={commodityByType}
                                nameKey="type"
                                valueKey="total"
                            />
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>
                                Produksi per Komoditas Tahun {latestYear} (ton)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CommodityBarChart
                                data={productionByCommodity}
                                xKey="name"
                                yKey="total"
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Pesan Masuk Terbaru</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {latestMessages.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada pesan.
                                </p>
                            )}
                            {latestMessages.map((msg) => (
                                <Link
                                    key={msg.id}
                                    href={admin.pesan.show(msg.id).url}
                                    className="block rounded-lg border border-border p-3 transition-colors hover:bg-accent/50"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium">
                                            {msg.name}
                                        </p>
                                        {!msg.is_read && (
                                            <span className="size-2 rounded-full bg-primary" />
                                        )}
                                    </div>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {msg.subject}
                                    </p>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Status Program Kerja</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-3 gap-4">
                            {programsByStatus.map((p) => (
                                <div
                                    key={p.status}
                                    className="rounded-lg border border-border p-4 text-center"
                                >
                                    <p className="text-2xl font-bold text-primary">
                                        {p.total}
                                    </p>
                                    <p className="text-xs text-muted-foreground capitalize">
                                        {p.status}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: admin.dashboard().url }],
};
