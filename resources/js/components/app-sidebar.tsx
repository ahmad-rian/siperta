import { Link, usePage } from '@inertiajs/react';
import {
    Bell,
    FileText,
    Images,
    LayoutGrid,
    Mail,
    Newspaper,
    Settings2,
    ShieldCheck,
    Sprout,
    Target,
    Users2,
    Wheat,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import admin from '@/routes/admin';
import type { NavItem, SharedData } from '@/types';

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const isSuperAdmin = auth.user?.role === 'superadmin';

    const utama: NavItem[] = [
        { title: 'Dashboard', href: admin.dashboard(), icon: LayoutGrid },
    ];

    const konten: NavItem[] = [
        { title: 'Berita', href: admin.berita.index(), icon: Newspaper },
        { title: 'Galeri', href: admin.galeri.index(), icon: Images },
        { title: 'Komoditas', href: admin.komoditas.index(), icon: Wheat },
        { title: 'Program Kerja', href: admin.program.index(), icon: Target },
        { title: 'Pengumuman', href: admin.pengumuman.index(), icon: Bell },
        { title: 'Struktur', href: admin.struktur.index(), icon: Sprout },
        { title: 'Dokumen', href: admin.dokumen.index(), icon: FileText },
    ];

    const komunikasi: NavItem[] = [
        { title: 'Pesan Masuk', href: admin.pesan.index(), icon: Mail },
    ];

    const sistem: NavItem[] = [
        { title: 'Profil Situs', href: admin.profil.edit(), icon: Settings2 },
        ...(isSuperAdmin
            ? [
                  { title: 'Pengguna', href: admin.users.index(), icon: Users2 },
                  { title: 'Role & Akses', href: admin.roles.index(), icon: ShieldCheck },
              ]
            : []),
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={admin.dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={utama} label="Utama" />
                <NavMain items={konten} label="Konten" />
                <NavMain items={komunikasi} label="Komunikasi" />
                <NavMain items={sistem} label="Sistem" />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
