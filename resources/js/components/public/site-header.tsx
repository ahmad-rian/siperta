import { Link, usePage } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { FaIcon } from '@/components/ui/fa-icon';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { home, login, profil, struktur, visiMisi } from '@/routes';
import berita from '@/routes/berita';
import dokumen from '@/routes/dokumen';
import galeri from '@/routes/galeri';
import komoditas from '@/routes/komoditas';
import kontak from '@/routes/kontak';
import pengumuman from '@/routes/pengumuman';
import program from '@/routes/program';
import type { SharedData } from '@/types';

type Leaf = { label: string; href: string; icon: string; desc: string };
type Group = { label: string; items: Leaf[] };

const groups: Group[] = [
    {
        label: 'Profil',
        items: [
            { label: 'Profil Dinas', href: profil().url, icon: 'building-columns', desc: 'Sejarah, tugas pokok & fungsi' },
            { label: 'Visi & Misi', href: visiMisi().url, icon: 'bullseye', desc: 'Arah dan tujuan dinas' },
            { label: 'Struktur Organisasi', href: struktur().url, icon: 'sitemap', desc: 'Susunan pejabat dinas' },
        ],
    },
    {
        label: 'Informasi',
        items: [
            { label: 'Berita', href: berita.index().url, icon: 'newspaper', desc: 'Berita & kegiatan terkini' },
            { label: 'Galeri', href: galeri.index().url, icon: 'images', desc: 'Dokumentasi kegiatan' },
            { label: 'Pengumuman', href: pengumuman.index().url, icon: 'bullhorn', desc: 'Informasi resmi' },
            { label: 'Dokumen', href: dokumen.index().url, icon: 'file-lines', desc: 'Unduh dokumen publik' },
        ],
    },
    {
        label: 'Data Pertanian',
        items: [
            { label: 'Komoditas', href: komoditas.index().url, icon: 'wheat-awn', desc: 'Data produksi komoditas' },
            { label: 'Program Kerja', href: program.index().url, icon: 'diagram-project', desc: 'Program & kegiatan dinas' },
        ],
    },
];

export function SiteHeader() {
    const page = usePage<SharedData>();
    const { auth } = page.props;
    const currentPath = page.url;
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        href === '/' ? currentPath === '/' : currentPath.startsWith(href);

    const groupActive = (g: Group) => g.items.some((i) => isActive(i.href));

    return (
        <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
            <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
                <Link href={home()} className="flex items-center gap-2.5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                        <FaIcon name="wheat-awn" className="size-5" />
                    </span>
                    <span className="hidden flex-col leading-tight sm:flex">
                        <span className="text-sm font-bold text-foreground">Disperta TPH</span>
                        <span className="text-[11px] text-muted-foreground">Provinsi Sumatera Selatan</span>
                    </span>
                </Link>

                <NavigationMenu className="ml-auto hidden lg:flex">
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuLink asChild>
                                <Link
                                    href={home()}
                                    className={cn(
                                        'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground',
                                        isActive(home().url) && 'bg-primary/10 text-primary',
                                    )}
                                >
                                    Beranda
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>

                        {groups.map((g) => (
                            <NavigationMenuItem key={g.label}>
                                <NavigationMenuTrigger
                                    className={cn(
                                        'bg-transparent text-muted-foreground hover:text-foreground data-[state=open]:text-primary',
                                        groupActive(g) && 'text-primary',
                                    )}
                                >
                                    {g.label}
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid w-72 gap-1 p-2">
                                        {g.items.map((item) => (
                                            <li key={item.href}>
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        href={item.href}
                                                        className="flex items-start gap-3 rounded-md p-2.5 transition-colors hover:bg-accent"
                                                    >
                                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                            <FaIcon name={item.icon} className="size-4" />
                                                        </span>
                                                        <span className="space-y-0.5">
                                                            <span className="block text-sm font-medium text-foreground">{item.label}</span>
                                                            <span className="block text-xs text-muted-foreground">{item.desc}</span>
                                                        </span>
                                                    </Link>
                                                </NavigationMenuLink>
                                            </li>
                                        ))}
                                    </ul>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        ))}

                        <NavigationMenuItem>
                            <NavigationMenuLink asChild>
                                <Link
                                    href={kontak.index()}
                                    className={cn(
                                        'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground',
                                        isActive(kontak.index().url) && 'bg-primary/10 text-primary',
                                    )}
                                >
                                    Kontak
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>

                <div className="ml-auto flex items-center gap-1.5 lg:ml-3">
                    <ThemeToggle />

                    <Button asChild size="sm" className="hidden sm:inline-flex">
                        <Link href={auth.user ? '/admin/dashboard' : login()}>
                            <FaIcon name={auth.user ? 'gauge' : 'right-to-bracket'} className="mr-1.5 size-3.5" />
                            {auth.user ? 'Dashboard' : 'Login'}
                        </Link>
                    </Button>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="outline" size="icon">
                                <FaIcon name="bars" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-80 overflow-y-auto">
                            <div className="mt-6 flex flex-col gap-4 px-2 pb-8">
                                <Link
                                    href={home()}
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                        'rounded-md px-3 py-2.5 text-sm font-semibold hover:bg-accent',
                                        isActive(home().url) && 'bg-primary/10 text-primary',
                                    )}
                                >
                                    Beranda
                                </Link>

                                {groups.map((g) => (
                                    <div key={g.label} className="space-y-1">
                                        <p className="flex items-center gap-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                            <ChevronDown className="size-3" />
                                            {g.label}
                                        </p>
                                        {g.items.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setOpen(false)}
                                                className={cn(
                                                    'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground',
                                                    isActive(item.href) && 'bg-primary/10 text-primary',
                                                )}
                                            >
                                                <FaIcon name={item.icon} className="size-3.5" />
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                ))}

                                <Link
                                    href={kontak.index()}
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                        'rounded-md px-3 py-2.5 text-sm font-semibold hover:bg-accent',
                                        isActive(kontak.index().url) && 'bg-primary/10 text-primary',
                                    )}
                                >
                                    Kontak
                                </Link>

                                <Button asChild className="mt-2">
                                    <Link href={auth.user ? '/admin/dashboard' : login()}>
                                        {auth.user ? 'Dashboard Admin' : 'Login Admin'}
                                    </Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
