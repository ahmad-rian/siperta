import { Head, Link } from '@inertiajs/react';
import { SectionHeading } from '@/components/public/section-heading';
import { Badge } from '@/components/ui/badge';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatDate, formatNumber, stripHtml } from '@/lib/public-format';
import berita from '@/routes/berita';
import type { News } from '@/types/models';

type BeritaShowProps = {
    item: News;
    related: News[];
};

export default function BeritaShow({ item, related }: BeritaShowProps) {
    return (
        <>
            <Head title={item.title} />

            <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
                <Link
                    href={berita.index()}
                    className="mb-6 inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                    <FaIcon name="arrow-left" className="mr-2" />
                    Kembali ke Berita
                </Link>

                <Badge className="mb-4 capitalize">{item.category}</Badge>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {item.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    {item.author?.name && (
                        <span>
                            <FaIcon name="user" className="mr-1.5" />
                            {item.author.name}
                        </span>
                    )}
                    <span>
                        <FaIcon name="calendar" className="mr-1.5" />
                        {formatDate(item.published_at)}
                    </span>
                    <span>
                        <FaIcon name="eye" className="mr-1.5" />
                        {formatNumber(item.views)} kali dilihat
                    </span>
                </div>

                {item.thumbnail_url ? (
                    <img
                        src={item.thumbnail_url}
                        alt={item.title}
                        className="mt-8 aspect-video w-full rounded-xl object-cover"
                    />
                ) : (
                    <div className="mt-8 flex aspect-video w-full items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-green-800 text-5xl text-white/80">
                        <FaIcon name="newspaper" />
                    </div>
                )}

                <div
                    className="prose prose-green dark:prose-invert mt-8 max-w-none text-foreground"
                    dangerouslySetInnerHTML={{ __html: item.body }}
                />
            </article>

            {related.length > 0 && (
                <section className="border-t border-border bg-muted/40 py-12 md:py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6">
                        <SectionHeading
                            align="left"
                            eyebrow="Lainnya"
                            title="Berita Terkait"
                        />
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((news) => (
                                <Link
                                    key={news.id}
                                    href={berita.show(news.slug)}
                                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
                                >
                                    <div className="relative aspect-video overflow-hidden bg-muted">
                                        {news.thumbnail_url ? (
                                            <img
                                                src={news.thumbnail_url}
                                                alt={news.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-3xl text-white/80">
                                                <FaIcon name="newspaper" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col gap-2 p-5">
                                        <p className="text-xs text-muted-foreground">
                                            {formatDate(news.published_at)}
                                        </p>
                                        <h3 className="line-clamp-2 font-semibold text-foreground group-hover:text-primary">
                                            {news.title}
                                        </h3>
                                        <p className="line-clamp-2 text-sm text-muted-foreground">
                                            {news.excerpt ||
                                                stripHtml(news.body, 100)}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
