import { cn } from '@/lib/utils';

type Props = {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: 'left' | 'center';
    className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = 'center', className }: Props) {
    return (
        <div
            className={cn(
                'space-y-2',
                align === 'center' ? 'mx-auto max-w-2xl text-center' : 'text-left',
                className,
            )}
        >
            {eyebrow && (
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {eyebrow}
                </span>
            )}
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
            {description && <p className="text-muted-foreground">{description}</p>}
        </div>
    );
}
