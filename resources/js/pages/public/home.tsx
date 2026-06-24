import { Head, Link } from '@inertiajs/react';
import { SectionHeading } from '@/components/public/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatDate, formatNumber, stripHtml } from '@/lib/public-format';
import { cn } from '@/lib/utils';
import berita from '@/routes/berita';
import galeri from '@/routes/galeri';
import komoditas from '@/routes/komoditas';
import kontak from '@/routes/kontak';
import pengumuman from '@/routes/pengumuman';
import program from '@/routes/program';
import type { Announcement, GalleryItem, News, WorkProgram } from '@/types/models';

type HomeProps = {
    hero: { title: string; subtitle: string };
    stats: {
        news: number;
        commodities: number;
        programs: number;
        production: number;
        production_year: number | null;
    };
    latestNews: News[];
    featuredPrograms: WorkProgram[];
    gallery: GalleryItem[];
    announcements: Announcement[];
};

const HERO_IMAGE =
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80';

export default function Home({
    hero,
    stats,
    latestNews,
    featuredPrograms,
    gallery,
    announcements,
}: HomeProps) {
    const statCards = [
        { icon: 'newspaper', label: 'Berita Terbit', value: formatNumber(stats.news) },
        { icon: 'wheat-awn', label: 'Komoditas', value: formatNumber(stats.commodities) },
        { icon: 'diagram-project', label: 'Program Kerja', value: formatNumber(stats.programs) },
        {
            icon: 'chart-line',
            label: `Produksi ${stats.production_year ?? ''}`.trim(),
            value: `${formatNumber(stats.production)} ton`,
        },
    ];

    const [headline, ...rest] = latestNews;
    const sideNews = rest.slice(0, 4);

    return (
        <>
            <Head title="Beranda" />

            {/* HERO */}
            <section className="relative isolate overflow-hidden">
                <img
                    src={HERO_IMAGE}
                    alt="Lahan pertanian Sumatera Selatan"
                    className="absolute inset-0 -z-10 h-full w-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-green-950/95 via-green-900/85 to-green-800/65" />
                <div
                    aria-hidden
                    className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.06]"
                />

                <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-4 py-24 sm:px-6">
                    <Badge className="mb-6 w-fit gap-1.5 bg-accent text-accent-foreground hover:bg-accent">
                        <FaIcon name="leaf" />
                        Pemerintah Provinsi Sumatera Selatan
                    </Badge>
                    <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl">
                        {hero.title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-green-50/90">
                        {hero.subtitle}
                    </p>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <Button asChild size="lg">
                            <Link href={berita.index()}>
                                <FaIcon name="newspaper" className="mr-2" />
                                Jelajahi Berita
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white"
                        >
                            <Link href={kontak.index()}>
                                <FaIcon name="phone" className="mr-2" />
                                Hubungi Kami
                            </Link>
                        </Button>
                    </div>

                    {/* Glass stat bar inside hero */}
                    <div className="mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur md:grid-cols-4">
                        {statCards.map((stat) => (
                            <div key={stat.label} className="flex items-center gap-3 bg-white/5 px-5 py-4">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                                    <FaIcon name={stat.icon} className="size-4" />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-lg font-bold text-white">{stat.value}</p>
                                    <p className="truncate text-xs text-green-50/70">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BERITA TERBARU — featured + list */}
            {latestNews.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
                    <div className="flex items-end justify-between gap-4">
                        <SectionHeading
                            align="left"
                            eyebrow="Informasi"
                            title="Berita Terbaru"
                            description="Kabar terkini seputar kegiatan dan program dinas pertanian."
                        />
                        <Button asChild variant="ghost" className="hidden shrink-0 sm:inline-flex">
                            <Link href={berita.index()}>
                                Semua Berita
                                <FaIcon name="arrow-right" className="ml-2" />
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-10 grid gap-6 lg:grid-cols-2">
                        {headline && <FeaturedNews item={headline} />}
                        <div className="flex flex-col divide-y divide-border">
                            {sideNews.map((item) => (
                                <Link
                                    key={item.id}
                                    href={berita.show(item.slug)}
                                    className="group flex gap-4 py-4 first:pt-0"
                                >
                                    <div className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                                        {item.thumbnail_url ? (
                                            <img
                                                src={item.thumbnail_url}
                                                alt={item.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <GradientPlaceholder icon="newspaper" />
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="mb-1 text-xs text-muted-foreground">
                                            <FaIcon name="calendar" className="mr-1.5" />
                                            {formatDate(item.published_at)}
                                        </p>
                                        <h3 className="line-clamp-2 font-semibold leading-snug text-foreground group-hover:text-primary">
                                            {item.title}
                                        </h3>
                                        <span className="mt-1 inline-block text-xs font-medium text-primary">
                                            {item.category}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* PROGRAM UNGGULAN */}
            {featuredPrograms.length > 0 && (
                <section className="border-y border-border bg-muted/40 py-16 md:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6">
                        <SectionHeading
                            eyebrow="Prioritas"
                            title="Program Unggulan"
                            description="Inisiatif strategis untuk pertanian Sumatera Selatan yang maju dan mandiri."
                        />
                        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredPrograms.map((p) => (
                                <Link
                                    key={p.id}
                                    href={program.index()}
                                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                                        {p.image_url ? (
                                            <img
                                                src={p.image_url}
                                                alt={p.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <GradientPlaceholder icon={p.icon || 'seedling'} />
                                        )}
                                        <span className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                                            <FaIcon name={p.icon || 'seedling'} />
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col gap-2 p-5">
                                        <h3 className="font-semibold leading-snug text-foreground group-hover:text-primary">
                                            {p.title}
                                        </h3>
                                        <p className="line-clamp-3 text-sm text-muted-foreground">
                                            {stripHtml(p.description, 110)}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* GALERI — bento */}
            {gallery.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
                    <SectionHeading
                        eyebrow="Dokumentasi"
                        title="Galeri Kegiatan"
                        description="Momen kegiatan dan capaian dinas dalam gambar."
                    />
                    <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4">
                        {gallery.slice(0, 7).map((photo, i) => (
                            <Link
                                key={photo.id}
                                href={galeri.index()}
                                className={cn(
                                    'group relative overflow-hidden rounded-2xl bg-muted',
                                    i === 0 && 'col-span-2 row-span-2',
                                )}
                            >
                                {photo.image_url ? (
                                    <img
                                        src={photo.image_url}
                                        alt={photo.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <GradientPlaceholder icon="image" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />
                                <span className="absolute inset-x-3 bottom-3 line-clamp-2 text-sm font-medium text-white">
                                    {photo.title}
                                </span>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-10 text-center">
                        <Button asChild variant="outline">
                            <Link href={galeri.index()}>
                                <FaIcon name="images" className="mr-2" />
                                Buka Galeri Lengkap
                            </Link>
                        </Button>
                    </div>
                </section>
            )}

            {/* PENGUMUMAN */}
            {announcements.length > 0 && (
                <section className="border-t border-border bg-muted/40 py-16 md:py-20">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
                        <div>
                            <SectionHeading
                                align="left"
                                eyebrow="Penting"
                                title="Pengumuman Resmi"
                                description="Informasi dan pengumuman terbaru dari Dinas Pertanian TPH Provinsi Sumatera Selatan."
                            />
                            <Button asChild className="mt-6">
                                <Link href={pengumuman.index()}>
                                    Lihat Semua
                                    <FaIcon name="arrow-right" className="ml-2" />
                                </Link>
                            </Button>
                        </div>
                        <div className="space-y-3">
                            {announcements.map((item) => (
                                <Link
                                    key={item.id}
                                    href={pengumuman.show(item.slug)}
                                    className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
                                >
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/40 text-amber-700 dark:text-amber-400">
                                        <FaIcon name={item.is_pinned ? 'thumbtack' : 'bullhorn'} />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-medium text-foreground">{item.title}</p>
                                        <p className="text-xs text-muted-foreground">{formatDate(item.published_at)}</p>
                                    </div>
                                    <FaIcon name="chevron-right" className="shrink-0 text-muted-foreground" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="relative isolate overflow-hidden bg-primary py-16 text-primary-foreground md:py-20">
                <div
                    aria-hidden
                    className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:26px_26px] opacity-10"
                />
                <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
                    <h2 className="text-2xl font-bold sm:text-3xl">Punya pertanyaan seputar pertanian?</h2>
                    <p className="mt-3 max-w-xl opacity-90">
                        Sampaikan pertanyaan, saran, atau aspirasi Anda. Kami siap melayani masyarakat tani Sumatera Selatan.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button asChild size="lg" variant="secondary">
                            <Link href={kontak.index()}>
                                <FaIcon name="paper-plane" className="mr-2" />
                                Hubungi Kami
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-white/40 bg-transparent text-white hover:bg-white/15 hover:text-white"
                        >
                            <Link href={komoditas.index()}>
                                <FaIcon name="wheat-awn" className="mr-2" />
                                Lihat Data Komoditas
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}

function FeaturedNews({ item }: { item: News }) {
    return (
        <Link
            href={berita.show(item.slug)}
            className="group relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-2xl bg-muted"
        >
            {item.thumbnail_url ? (
                <img
                    src={item.thumbnail_url}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            ) : (
                <GradientPlaceholder icon="newspaper" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/30 to-transparent" />
            <div className="relative space-y-2 p-6 text-white">
                <Badge className="bg-accent text-accent-foreground hover:bg-accent">{item.category}</Badge>
                <h3 className="text-xl font-bold leading-snug drop-shadow-sm">{item.title}</h3>
                <p className="text-sm text-green-50/80">
                    <FaIcon name="calendar" className="mr-1.5" />
                    {formatDate(item.published_at)}
                </p>
            </div>
        </Link>
    );
}

function GradientPlaceholder({ icon }: { icon: string }) {
    return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-3xl text-white/80">
            <FaIcon name={icon} />
        </div>
    );
}
