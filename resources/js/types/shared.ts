import type { Auth } from '@/types/auth';

export type SiteSettings = {
    name: string;
    alamat: string | null;
    telepon: string | null;
    email: string | null;
    facebook: string | null;
    instagram: string | null;
    youtube: string | null;
};

export type SharedData = {
    name: string;
    auth: Auth;
    site: SiteSettings;
    sidebarOpen: boolean;
    [key: string]: unknown;
};
