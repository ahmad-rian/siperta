import { Link } from '@inertiajs/react';
import { ThemeToggle } from '@/components/theme-toggle';
import { FaIcon } from '@/components/ui/fa-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background p-6 md:p-10">
            {/* Dot pattern background */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(var(--color-primary)_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.12]"
            />
            {/* Soft green glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
            />

            <div className="absolute right-4 top-4">
                <ThemeToggle />
            </div>

            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8 rounded-2xl border border-border/60 bg-card/80 p-8 shadow-xl backdrop-blur">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={home()} className="flex flex-col items-center gap-3 font-medium">
                            <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                                <FaIcon name="wheat-awn" className="size-7" />
                            </span>
                            <span className="text-center leading-tight">
                                <span className="block text-sm font-bold text-foreground">Disperta TPH</span>
                                <span className="block text-xs text-muted-foreground">Provinsi Sumatera Selatan</span>
                            </span>
                        </Link>

                        <div className="space-y-1.5 text-center">
                            <h1 className="text-xl font-semibold text-foreground">{title}</h1>
                            <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                    </div>
                    {children}
                </div>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} Dinas Pertanian TPH Provinsi Sumatera Selatan
                </p>
            </div>
        </div>
    );
}
