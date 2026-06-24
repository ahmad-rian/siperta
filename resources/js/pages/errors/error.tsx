import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FaIcon } from '@/components/ui/fa-icon';
import { home } from '@/routes';

type Props = { status: number };

const messages: Record<number, { title: string; description: string; icon: string }> = {
    403: { title: 'Akses Ditolak', description: 'Anda tidak memiliki izin untuk mengakses halaman ini.', icon: 'lock' },
    404: { title: 'Halaman Tidak Ditemukan', description: 'Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.', icon: 'magnifying-glass' },
    419: { title: 'Sesi Kedaluwarsa', description: 'Sesi Anda telah berakhir. Silakan muat ulang halaman dan coba lagi.', icon: 'clock-rotate-left' },
    429: { title: 'Terlalu Banyak Permintaan', description: 'Anda mengirim terlalu banyak permintaan. Mohon tunggu sebentar.', icon: 'gauge-high' },
    500: { title: 'Kesalahan Server', description: 'Terjadi kesalahan pada server kami. Tim teknis telah diberitahu.', icon: 'triangle-exclamation' },
    503: { title: 'Sedang Pemeliharaan', description: 'Situs sedang dalam pemeliharaan. Silakan kembali beberapa saat lagi.', icon: 'screwdriver-wrench' },
};

export default function ErrorPage({ status }: Props) {
    const info = messages[status] ?? {
        title: 'Terjadi Kesalahan',
        description: 'Maaf, terjadi sesuatu yang tidak terduga.',
        icon: 'circle-exclamation',
    };

    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background p-6 text-center">
            <Head title={`${status} — ${info.title}`} />

            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(var(--color-primary)_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.1]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
            />

            <span className="flex size-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-xl shadow-primary/30">
                <FaIcon name={info.icon} className="size-9" />
            </span>

            <p className="mt-8 text-7xl font-black tracking-tight text-primary/90">{status}</p>
            <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">{info.title}</h1>
            <p className="mt-3 max-w-md text-muted-foreground">{info.description}</p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                    <Link href={home()}>
                        <FaIcon name="house" className="mr-2 size-4" />
                        Kembali ke Beranda
                    </Link>
                </Button>
                <Button size="lg" variant="outline" onClick={() => window.history.back()}>
                    <FaIcon name="arrow-left" className="mr-2 size-4" />
                    Halaman Sebelumnya
                </Button>
            </div>

            <p className="mt-12 text-xs text-muted-foreground">
                Dinas Pertanian TPH Provinsi Sumatera Selatan
            </p>
        </div>
    );
}
