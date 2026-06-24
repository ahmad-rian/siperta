import { Link, usePage } from '@inertiajs/react';
import { FaIcon } from '@/components/ui/fa-icon';
import { home, profil, struktur, visiMisi } from '@/routes';
import berita from '@/routes/berita';
import dokumen from '@/routes/dokumen';
import galeri from '@/routes/galeri';
import komoditas from '@/routes/komoditas';
import kontak from '@/routes/kontak';
import pengumuman from '@/routes/pengumuman';
import program from '@/routes/program';
import type { SharedData } from '@/types';

export function SiteFooter() {
    const { site } = usePage<SharedData>().props;
    const year = new Date().getFullYear();

    const quickLinks = [
        { label: 'Beranda', href: home().url },
        { label: 'Profil Dinas', href: profil().url },
        { label: 'Visi & Misi', href: visiMisi().url },
        { label: 'Struktur Organisasi', href: struktur().url },
        { label: 'Program Kerja', href: program.index().url },
    ];

    const infoLinks = [
        { label: 'Berita', href: berita.index().url },
        { label: 'Galeri', href: galeri.index().url },
        { label: 'Komoditas', href: komoditas.index().url },
        { label: 'Pengumuman', href: pengumuman.index().url },
        { label: 'Dokumen', href: dokumen.index().url },
        { label: 'Kontak', href: kontak.index().url },
    ];

    const socials = [
        { name: 'facebook', href: site.facebook },
        { name: 'instagram', href: site.instagram },
        { name: 'youtube', href: site.youtube },
    ].filter((s) => s.href);

    return (
        <footer className="mt-auto border-t border-border bg-primary text-primary-foreground">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground/15">
                            <FaIcon name="wheat-awn" className="size-5" />
                        </span>
                        <span className="font-bold leading-tight">
                            Disperta TPH
                            <br />
                            <span className="text-xs font-normal opacity-80">Provinsi Sumatera Selatan</span>
                        </span>
                    </div>
                    <p className="text-sm leading-relaxed opacity-80">{site.name}</p>
                </div>

                <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide opacity-90">Tautan Cepat</h3>
                    <ul className="space-y-2 text-sm opacity-80">
                        {quickLinks.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="transition-opacity hover:opacity-100">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide opacity-90">Informasi</h3>
                    <ul className="space-y-2 text-sm opacity-80">
                        {infoLinks.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="transition-opacity hover:opacity-100">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide opacity-90">Kontak</h3>
                    <ul className="space-y-2 text-sm opacity-80">
                        {site.alamat && (
                            <li className="flex gap-2">
                                <FaIcon name="location-dot" className="mt-1 size-3.5 shrink-0" />
                                <span>{site.alamat}</span>
                            </li>
                        )}
                        {site.telepon && (
                            <li className="flex gap-2">
                                <FaIcon name="phone" className="mt-1 size-3.5 shrink-0" />
                                <span>{site.telepon}</span>
                            </li>
                        )}
                        {site.email && (
                            <li className="flex gap-2">
                                <FaIcon name="envelope" className="mt-1 size-3.5 shrink-0" />
                                <span>{site.email}</span>
                            </li>
                        )}
                    </ul>
                    {socials.length > 0 && (
                        <div className="mt-4 flex gap-2">
                            {socials.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.href as string}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex size-9 items-center justify-center rounded-full bg-primary-foreground/15 transition-colors hover:bg-primary-foreground/25"
                                >
                                    <FaIcon name={s.name} type="brands" className="size-4" />
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="border-t border-primary-foreground/15 py-4 text-center text-xs opacity-70">
                © {year} {site.name}. Hak Cipta Dilindungi.
            </div>
        </footer>
    );
}
