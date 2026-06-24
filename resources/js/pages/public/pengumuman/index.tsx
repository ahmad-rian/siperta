import { Head, Link } from '@inertiajs/react';
import { DataPagination } from '@/components/admin/data-pagination';
import { PageHero } from '@/components/public/page-hero';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatDate, stripHtml } from '@/lib/public-format';
import { cn } from '@/lib/utils';
import pengumuman from '@/routes/pengumuman';
import type { Announcement, Paginated } from '@/types/models';

type PengumumanIndexProps = {
    announcements: Paginated<Announcement>;
};

export default function PengumumanIndex({
    announcements,
}: PengumumanIndexProps) {
    return (
        <>
            <Head title="Pengumuman" />

            <PageHero
                title="Pengumuman"
                description="Informasi resmi terbaru dari Dinas Pertanian."
                icon="bullhorn"
            />

            <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16">
                {announcements.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
                        <FaIcon
                            name="bullhorn"
                            className="mb-4 text-4xl text-muted-foreground/40"
                        />
                        <p className="font-medium text-foreground">
                            Belum ada pengumuman.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {announcements.data.map((item) => (
                            <Link
                                key={item.id}
                                href={pengumuman.show(item.slug)}
                                className={cn(
                                    'block rounded-xl border bg-card p-5 transition-shadow hover:shadow-md',
                                    item.is_pinned
                                        ? 'border-accent/50 bg-accent/5'
                                        : 'border-border',
                                )}
                            >
                                <div className="flex items-start gap-4">
                                    <span
                                        className={cn(
                                            'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                                            item.is_pinned
                                                ? 'bg-accent/20 text-yellow-600'
                                                : 'bg-primary/10 text-primary',
                                        )}
                                    >
                                        <FaIcon
                                            name={
                                                item.is_pinned
                                                    ? 'thumbtack'
                                                    : 'bullhorn'
                                            }
                                        />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <div className="mb-1 flex flex-wrap items-center gap-2">
                                            {item.is_pinned && (
                                                <span className="inline-flex items-center rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-yellow-700 dark:text-yellow-400">
                                                    <FaIcon
                                                        name="thumbtack"
                                                        className="mr-1"
                                                    />
                                                    Disematkan
                                                </span>
                                            )}
                                            <span className="text-xs text-muted-foreground">
                                                <FaIcon
                                                    name="calendar"
                                                    className="mr-1"
                                                />
                                                {formatDate(item.published_at)}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-foreground">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                            {stripHtml(item.body, 160)}
                                        </p>
                                    </div>
                                    <FaIcon
                                        name="chevron-right"
                                        className="mt-1 shrink-0 text-muted-foreground"
                                    />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                <DataPagination links={announcements.links} />
            </section>
        </>
    );
}
