import { Head, router } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatFileSize, formatNumber } from '@/lib/public-format';
import dokumen from '@/routes/dokumen';
import type { Document } from '@/types/models';

type DokumenProps = {
    documents: Document[];
    categories: string[];
    filters: { category: string };
};

export default function Dokumen({
    documents,
    categories,
    filters,
}: DokumenProps) {
    const setCategory = (category: string) => {
        router.get(
            dokumen.index().url,
            { category },
            { preserveState: true, replace: true, preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Dokumen" />

            <PageHero
                title="Dokumen &amp; Unduhan"
                description="Berkas resmi, regulasi, dan publikasi Dinas Pertanian."
                icon="folder-open"
            />

            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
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

                {documents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
                        <FaIcon
                            name="folder-open"
                            className="mb-4 text-4xl text-muted-foreground/40"
                        />
                        <p className="font-medium text-foreground">
                            Belum ada dokumen.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {documents.map((doc) => (
                            <Card
                                key={doc.id}
                                className="transition-shadow hover:shadow-lg"
                            >
                                <CardContent className="flex gap-4 p-5">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-xl text-red-600 dark:bg-red-500/15">
                                        <FaIcon name="file-pdf" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <div className="mb-1 flex flex-wrap items-center gap-2">
                                            <Badge
                                                variant="secondary"
                                                className="capitalize"
                                            >
                                                {doc.category}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground">
                                                {formatFileSize(doc.file_size)}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-foreground">
                                            {doc.title}
                                        </h3>
                                        {doc.description && (
                                            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                                {doc.description}
                                            </p>
                                        )}
                                        <div className="mt-3 flex items-center justify-between gap-2">
                                            <span className="text-xs text-muted-foreground">
                                                <FaIcon
                                                    name="download"
                                                    className="mr-1"
                                                />
                                                {formatNumber(doc.downloads)}{' '}
                                                unduhan
                                            </span>
                                            <Button asChild size="sm">
                                                <a
                                                    href={
                                                        dokumen.download(doc.id)
                                                            .url
                                                    }
                                                >
                                                    <FaIcon
                                                        name="download"
                                                        className="mr-2"
                                                    />
                                                    Unduh
                                                </a>
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
