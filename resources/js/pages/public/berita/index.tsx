import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { DataPagination } from '@/components/admin/data-pagination';
import { PageHero } from '@/components/public/page-hero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { formatDate, stripHtml } from '@/lib/public-format';
import { cn } from '@/lib/utils';
import berita from '@/routes/berita';
import type { News, Paginated } from '@/types/models';

type BeritaIndexProps = {
    news: Paginated<News>;
    categories: string[];
    filters: { q: string; category: string };
};

export default function BeritaIndex({
    news,
    categories,
    filters,
}: BeritaIndexProps) {
    const [query, setQuery] = useState(filters.q ?? '');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = setTimeout(() => {
            router.get(
                berita.index().url,
                { q: query, category: filters.category },
                { preserveState: true, replace: true, preserveScroll: true },
            );
        }, 300);

        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query]);

    const setCategory = (category: string) => {
        router.get(
            berita.index().url,
            { q: query, category },
            { preserveState: true, replace: true, preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Berita" />

            <PageHero
                title="Berita"
                description="Kabar terkini seputar kegiatan dan program Dinas Pertanian."
                icon="newspaper"
            />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
                {/* Search + filters */}
                <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="relative w-full max-w-sm">
                        <FaIcon
                            name="magnifying-glass"
                            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                        />
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cari berita..."
                            className="pl-9"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            size="sm"
                            variant={filters.category ? 'outline' : 'default'}
                            onClick={() => setCategory('')}
                        >
                            Semua
                        </Button>
                        {categories.map((category) => (
                            <Button
                                key={category}
                                size="sm"
                                variant={
                                    filters.category === category
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => setCategory(category)}
                                className="capitalize"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>
                </div>

                {news.data.length === 0 ? (
                    <EmptyState />
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {news.data.map((item) => (
                            <NewsCard key={item.id} item={item} />
                        ))}
                    </div>
                )}

                <DataPagination links={news.links} />
            </section>
        </>
    );
}

function NewsCard({ item }: { item: News }) {
    return (
        <Link
            href={berita.show(item.slug)}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
        >
            <div className="relative aspect-video overflow-hidden bg-muted">
                {item.thumbnail_url ? (
                    <img
                        src={item.thumbnail_url}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-3xl text-white/80">
                        <FaIcon name="newspaper" />
                    </div>
                )}
                <Badge className="absolute top-3 left-3 capitalize">
                    {item.category}
                </Badge>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-xs text-muted-foreground">
                    <FaIcon name="calendar" className="mr-1.5" />
                    {formatDate(item.published_at)}
                </p>
                <h3 className="line-clamp-2 font-semibold text-foreground group-hover:text-primary">
                    {item.title}
                </h3>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                    {item.excerpt || stripHtml(item.body, 140)}
                </p>
            </div>
        </Link>
    );
}

function EmptyState() {
    return (
        <div
            className={cn(
                'flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center',
            )}
        >
            <FaIcon
                name="newspaper"
                className="mb-4 text-4xl text-muted-foreground/40"
            />
            <p className="font-medium text-foreground">
                Tidak ada berita ditemukan
            </p>
            <p className="text-sm text-muted-foreground">
                Coba ubah kata kunci atau filter kategori.
            </p>
        </div>
    );
}
