import { Head, Link, router } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatNumber } from '@/lib/public-format';
import komoditas from '@/routes/komoditas';
import type { Commodity } from '@/types/models';

type KomoditasIndexProps = {
    commodities: Commodity[];
    types: string[];
    filters: { type: string };
};

export default function KomoditasIndex({
    commodities,
    types,
    filters,
}: KomoditasIndexProps) {
    const setType = (type: string) => {
        router.get(
            komoditas.index().url,
            { type },
            { preserveState: true, replace: true, preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Komoditas" />

            <PageHero
                title="Komoditas Pertanian"
                description="Data komoditas tanaman pangan dan hortikultura beserta produksinya."
                icon="wheat-awn"
            />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
                <div className="mb-10 flex flex-wrap gap-2">
                    <Button
                        size="sm"
                        variant={filters.type ? 'outline' : 'default'}
                        onClick={() => setType('')}
                    >
                        Semua
                    </Button>
                    {types.map((type) => (
                        <Button
                            key={type}
                            size="sm"
                            variant={
                                filters.type === type ? 'default' : 'outline'
                            }
                            onClick={() => setType(type)}
                            className="capitalize"
                        >
                            {type}
                        </Button>
                    ))}
                </div>

                {commodities.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
                        <FaIcon
                            name="wheat-awn"
                            className="mb-4 text-4xl text-muted-foreground/40"
                        />
                        <p className="font-medium text-foreground">
                            Belum ada data komoditas.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {commodities.map((commodity) => (
                            <Link
                                key={commodity.id}
                                href={komoditas.show(commodity.slug)}
                                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
                            >
                                <div className="relative aspect-video overflow-hidden bg-muted">
                                    {commodity.image_url ? (
                                        <img
                                            src={commodity.image_url}
                                            alt={commodity.name}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-4xl text-white/80">
                                            <FaIcon name="wheat-awn" />
                                        </div>
                                    )}
                                    <Badge
                                        variant="secondary"
                                        className="absolute top-3 left-3 capitalize"
                                    >
                                        {commodity.type}
                                    </Badge>
                                </div>
                                <div className="flex flex-1 flex-col gap-1 p-5">
                                    <h3 className="font-semibold text-foreground group-hover:text-primary">
                                        {commodity.name}
                                    </h3>
                                    <p className="mt-auto text-sm text-muted-foreground">
                                        <FaIcon
                                            name="chart-line"
                                            className="mr-1.5 text-primary"
                                        />
                                        {commodity.latest_production
                                            ? `${formatNumber(commodity.latest_production)} ${commodity.unit}`
                                            : 'Data belum tersedia'}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
