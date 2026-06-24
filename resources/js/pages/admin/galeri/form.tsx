import { Head, Link, useForm } from '@inertiajs/react';
import { ImageUpload } from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import type { GalleryItem } from '@/types';

type Props = {
    item?: GalleryItem;
};

export default function GaleriForm({ item }: Props) {
    const form = useForm({
        title: item?.title ?? '',
        category: item?.category ?? '',
        description: item?.description ?? '',
        taken_at: item?.taken_at ? item.taken_at.slice(0, 10) : '',
        sort_order: item?.sort_order ?? 0,
        image: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { forceFormData: true, preserveScroll: true } as const;
        if (item) {
            form.transform((d) => ({ ...d, _method: 'put' }));
            form.post(admin.galeri.update(item).url, opts);
        } else {
            form.post(admin.galeri.store().url, opts);
        }
    };

    return (
        <>
            <Head title={item ? 'Edit Galeri' : 'Tambah Galeri'} />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.galeri.index().url}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {item ? 'Edit Galeri' : 'Tambah Galeri'}
                    </h1>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        <form onSubmit={submit} className="grid gap-5">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Judul</Label>
                                <Input
                                    id="title"
                                    value={form.data.title}
                                    onChange={(e) =>
                                        form.setData('title', e.target.value)
                                    }
                                />
                                {form.errors.title && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.title}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="category">Kategori</Label>
                                <Input
                                    id="category"
                                    value={form.data.category}
                                    onChange={(e) =>
                                        form.setData('category', e.target.value)
                                    }
                                />
                                {form.errors.category && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.category}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Deskripsi</Label>
                                <Textarea
                                    id="description"
                                    rows={3}
                                    value={form.data.description}
                                    onChange={(e) =>
                                        form.setData(
                                            'description',
                                            e.target.value,
                                        )
                                    }
                                />
                                {form.errors.description && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="taken_at">
                                        Tanggal Diambil
                                    </Label>
                                    <Input
                                        id="taken_at"
                                        type="date"
                                        value={form.data.taken_at}
                                        onChange={(e) =>
                                            form.setData(
                                                'taken_at',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {form.errors.taken_at && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.taken_at}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="sort_order">Urutan</Label>
                                    <Input
                                        id="sort_order"
                                        type="number"
                                        value={form.data.sort_order}
                                        onChange={(e) =>
                                            form.setData(
                                                'sort_order',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                    {form.errors.sort_order && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.sort_order}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <ImageUpload
                                label="Gambar (wajib)"
                                name="image"
                                current={item?.image_url}
                                onChange={(file) => form.setData('image', file)}
                                error={form.errors.image}
                            />

                            <div className="flex gap-2">
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    Simpan
                                </Button>
                                <Button asChild variant="outline" type="button">
                                    <Link href={admin.galeri.index().url}>
                                        Batal
                                    </Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

GaleriForm.layout = {
    breadcrumbs: [
        { title: 'Galeri', href: admin.galeri.index().url },
        { title: 'Form', href: '#' },
    ],
};
