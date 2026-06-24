import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';

type Settings = {
    profil_sejarah: string | null;
    profil_tupoksi: string | null;
    profil_visi: string | null;
    profil_misi: string[];
    kontak_alamat: string | null;
    kontak_telepon: string | null;
    kontak_email: string | null;
    kontak_maps: string | null;
    kontak_facebook: string | null;
    kontak_instagram: string | null;
    kontak_youtube: string | null;
    hero_title: string | null;
    hero_subtitle: string | null;
    site_name: string | null;
};

type Props = {
    settings: Settings;
};

export default function Profil({ settings }: Props) {
    const form = useForm({
        site_name: settings.site_name ?? '',
        hero_title: settings.hero_title ?? '',
        hero_subtitle: settings.hero_subtitle ?? '',
        profil_sejarah: settings.profil_sejarah ?? '',
        profil_tupoksi: settings.profil_tupoksi ?? '',
        profil_visi: settings.profil_visi ?? '',
        profil_misi: settings.profil_misi ?? [],
        kontak_alamat: settings.kontak_alamat ?? '',
        kontak_telepon: settings.kontak_telepon ?? '',
        kontak_email: settings.kontak_email ?? '',
        kontak_maps: settings.kontak_maps ?? '',
        kontak_facebook: settings.kontak_facebook ?? '',
        kontak_instagram: settings.kontak_instagram ?? '',
        kontak_youtube: settings.kontak_youtube ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(admin.profil.update().url, { preserveScroll: true });
    };

    const addMisi = () => {
        form.setData('profil_misi', [...form.data.profil_misi, '']);
    };

    const removeMisi = (index: number) => {
        form.setData(
            'profil_misi',
            form.data.profil_misi.filter((_, i) => i !== index),
        );
    };

    const updateMisi = (index: number, value: string) => {
        form.setData(
            'profil_misi',
            form.data.profil_misi.map((m, i) => (i === index ? value : m)),
        );
    };

    return (
        <>
            <Head title="Profil & Pengaturan" />
            <form onSubmit={submit} className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Profil & Pengaturan
                    </h1>
                    <p className="text-muted-foreground">
                        Kelola identitas situs dan profil dinas.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Identitas Situs</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-5">
                        <div className="grid gap-2">
                            <Label htmlFor="site_name">Nama Situs</Label>
                            <Input
                                id="site_name"
                                value={form.data.site_name}
                                onChange={(e) =>
                                    form.setData('site_name', e.target.value)
                                }
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="hero_title">Judul Hero</Label>
                            <Input
                                id="hero_title"
                                value={form.data.hero_title}
                                onChange={(e) =>
                                    form.setData('hero_title', e.target.value)
                                }
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="hero_subtitle">Subjudul Hero</Label>
                            <Input
                                id="hero_subtitle"
                                value={form.data.hero_subtitle}
                                onChange={(e) =>
                                    form.setData(
                                        'hero_subtitle',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Profil Dinas</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-5">
                        <div className="grid gap-2">
                            <Label htmlFor="profil_sejarah">Sejarah</Label>
                            <Textarea
                                id="profil_sejarah"
                                rows={6}
                                value={form.data.profil_sejarah}
                                onChange={(e) =>
                                    form.setData(
                                        'profil_sejarah',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="profil_tupoksi">
                                Tugas Pokok & Fungsi
                            </Label>
                            <Textarea
                                id="profil_tupoksi"
                                rows={6}
                                value={form.data.profil_tupoksi}
                                onChange={(e) =>
                                    form.setData(
                                        'profil_tupoksi',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="profil_visi">Visi</Label>
                            <Textarea
                                id="profil_visi"
                                rows={3}
                                value={form.data.profil_visi}
                                onChange={(e) =>
                                    form.setData('profil_visi', e.target.value)
                                }
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Misi</CardTitle>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addMisi}
                        >
                            <FaIcon name="plus" />
                            Tambah Misi
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {form.data.profil_misi.length === 0 && (
                            <p className="text-sm text-muted-foreground">
                                Belum ada misi.
                            </p>
                        )}
                        {form.data.profil_misi.map((misi, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2"
                            >
                                <Input
                                    value={misi}
                                    onChange={(e) =>
                                        updateMisi(index, e.target.value)
                                    }
                                    placeholder={`Misi ${index + 1}`}
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeMisi(index)}
                                >
                                    <FaIcon name="trash" />
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Kontak</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-5">
                        <div className="grid gap-2">
                            <Label htmlFor="kontak_alamat">Alamat</Label>
                            <Textarea
                                id="kontak_alamat"
                                rows={3}
                                value={form.data.kontak_alamat}
                                onChange={(e) =>
                                    form.setData(
                                        'kontak_alamat',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="kontak_telepon">Telepon</Label>
                                <Input
                                    id="kontak_telepon"
                                    value={form.data.kontak_telepon}
                                    onChange={(e) =>
                                        form.setData(
                                            'kontak_telepon',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="kontak_email">Email</Label>
                                <Input
                                    id="kontak_email"
                                    value={form.data.kontak_email}
                                    onChange={(e) =>
                                        form.setData(
                                            'kontak_email',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="kontak_maps">
                                Embed Maps (iframe)
                            </Label>
                            <Textarea
                                id="kontak_maps"
                                rows={3}
                                value={form.data.kontak_maps}
                                onChange={(e) =>
                                    form.setData('kontak_maps', e.target.value)
                                }
                            />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="grid gap-2">
                                <Label htmlFor="kontak_facebook">
                                    Facebook
                                </Label>
                                <Input
                                    id="kontak_facebook"
                                    value={form.data.kontak_facebook}
                                    onChange={(e) =>
                                        form.setData(
                                            'kontak_facebook',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="kontak_instagram">
                                    Instagram
                                </Label>
                                <Input
                                    id="kontak_instagram"
                                    value={form.data.kontak_instagram}
                                    onChange={(e) =>
                                        form.setData(
                                            'kontak_instagram',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="kontak_youtube">YouTube</Label>
                                <Input
                                    id="kontak_youtube"
                                    value={form.data.kontak_youtube}
                                    onChange={(e) =>
                                        form.setData(
                                            'kontak_youtube',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Button type="submit" disabled={form.processing}>
                    Simpan Perubahan
                </Button>
            </form>
        </>
    );
}

Profil.layout = {
    breadcrumbs: [
        { title: 'Profil & Pengaturan', href: admin.profil.edit().url },
    ],
};
