import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { DataPagination } from '@/components/admin/data-pagination';
import { PageHero } from '@/components/public/page-hero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { FaIcon } from '@/components/ui/fa-icon';
import galeri from '@/routes/galeri';
import type { GalleryItem, Paginated } from '@/types/models';

type GaleriProps = {
    items: Paginated<GalleryItem>;
    categories: string[];
    filters: { category: string };
};

export default function Galeri({ items, categories, filters }: GaleriProps) {
    const [active, setActive] = useState<GalleryItem | null>(null);

    const setCategory = (category: string) => {
        router.get(
            galeri.index().url,
            { category },
            { preserveState: true, replace: true, preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Galeri" />

            <PageHero
                title="Galeri"
                description="Dokumentasi kegiatan dan capaian Dinas Pertanian."
                icon="images"
            />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
                <div className="mb-10 flex flex-wrap gap-2">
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

                {items.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
                        <FaIcon
                            name="images"
                            className="mb-4 text-4xl text-muted-foreground/40"
                        />
                        <p className="font-medium text-foreground">
                            Belum ada foto pada galeri ini.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {items.data.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActive(item)}
                                className="group relative aspect-square overflow-hidden rounded-xl bg-muted text-left"
                            >
                                {item.image_url ? (
                                    <img
                                        src={item.image_url}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-3xl text-white/80">
                                        <FaIcon name="image" />
                                    </div>
                                )}
                                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-green-950/80 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                                    <p className="line-clamp-2 text-sm font-semibold text-white">
                                        {item.title}
                                    </p>
                                    <span className="mt-1 text-xs text-green-100/80 capitalize">
                                        {item.category}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                <DataPagination links={items.links} />
            </section>

            <Dialog
                open={active !== null}
                onOpenChange={(open) => !open && setActive(null)}
            >
                <DialogContent className="max-w-3xl">
                    {active && (
                        <>
                            <div className="overflow-hidden rounded-lg bg-muted">
                                {active.image_url ? (
                                    <img
                                        src={active.image_url}
                                        alt={active.title}
                                        className="max-h-[70vh] w-full object-contain"
                                    />
                                ) : (
                                    <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-5xl text-white/80">
                                        <FaIcon name="image" />
                                    </div>
                                )}
                            </div>
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-2">
                                    {active.title}
                                    <Badge
                                        variant="secondary"
                                        className="capitalize"
                                    >
                                        {active.category}
                                    </Badge>
                                </DialogTitle>
                                {active.description && (
                                    <DialogDescription>
                                        {active.description}
                                    </DialogDescription>
                                )}
                            </DialogHeader>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
