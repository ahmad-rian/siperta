import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatDate } from '@/lib/public-format';
import pengumuman from '@/routes/pengumuman';
import type { Announcement } from '@/types/models';

type PengumumanShowProps = {
    item: Announcement;
};

export default function PengumumanShow({ item }: PengumumanShowProps) {
    return (
        <>
            <Head title={item.title} />

            <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
                <Link
                    href={pengumuman.index()}
                    className="mb-6 inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                    <FaIcon name="arrow-left" className="mr-2" />
                    Kembali ke Pengumuman
                </Link>

                {item.is_pinned && (
                    <span className="mb-3 inline-flex items-center rounded-full bg-accent/20 px-2.5 py-0.5 text-xs font-medium text-yellow-700 dark:text-yellow-400">
                        <FaIcon name="thumbtack" className="mr-1.5" />
                        Disematkan
                    </span>
                )}

                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {item.title}
                </h1>

                <p className="mt-3 text-sm text-muted-foreground">
                    <FaIcon name="calendar" className="mr-1.5" />
                    {formatDate(item.published_at)}
                </p>

                <div
                    className="prose prose-green dark:prose-invert mt-8 max-w-none text-foreground"
                    dangerouslySetInnerHTML={{ __html: item.body }}
                />

                {item.attachment_url && (
                    <div className="mt-8 border-t border-border pt-6">
                        <Button asChild>
                            <a
                                href={item.attachment_url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaIcon name="paperclip" className="mr-2" />
                                Unduh Lampiran
                            </a>
                        </Button>
                    </div>
                )}
            </article>
        </>
    );
}
