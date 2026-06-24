import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';

type PageLink = { url: string | null; label: string; active: boolean };

export function DataPagination({ links }: { links: PageLink[] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav className="flex flex-wrap items-center justify-center gap-1 pt-4">
            {links.map((link, i) =>
                link.url ? (
                    <Link
                        key={i}
                        href={link.url}
                        preserveScroll
                        preserveState
                        className={cn(
                            'min-w-9 rounded-md px-3 py-1.5 text-center text-sm transition-colors hover:bg-accent',
                            link.active && 'bg-primary text-primary-foreground hover:bg-primary',
                        )}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={i}
                        className="min-w-9 rounded-md px-3 py-1.5 text-center text-sm text-muted-foreground/50"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
