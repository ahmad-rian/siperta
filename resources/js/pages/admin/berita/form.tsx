import { Head, Link, useForm } from '@inertiajs/react';
import { ImageUpload } from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import type { News } from '@/types';

type Props = {
    item?: News;
};

const CATEGORIES = ['Umum', 'Panen', 'Bantuan', 'Pelatihan', 'Harga'];

export default function BeritaForm({ item }: Props) {
    const form = useForm({
        title: item?.title ?? '',
        category: item?.category ?? 'Umum',
        excerpt: item?.excerpt ?? '',
        body: item?.body ?? '',
        is_published: item?.is_published ?? false,
        published_at: item?.published_at ? item.published_at.slice(0, 10) : '',
        thumbnail: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { forceFormData: true, preserveScroll: true } as const;
        if (item) {
            form.transform((d) => ({ ...d, _method: 'put' }));
            form.post(admin.berita.update(item).url, opts);
        } else {
            form.post(admin.berita.store().url, opts);
        }
    };

    return (
        <>
            <Head title={item ? 'Edit Berita' : 'Tambah Berita'} />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.berita.index().url}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {item ? 'Edit Berita' : 'Tambah Berita'}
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
                                <Select
                                    value={form.data.category}
                                    onValueChange={(v) =>
                                        form.setData('category', v)
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {CATEGORIES.map((c) => (
                                            <SelectItem key={c} value={c}>
                                                {c}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {form.errors.category && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.category}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="excerpt">Ringkasan</Label>
                                <Textarea
                                    id="excerpt"
                                    rows={3}
                                    value={form.data.excerpt}
                                    onChange={(e) =>
                                        form.setData('excerpt', e.target.value)
                                    }
                                />
                                {form.errors.excerpt && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.excerpt}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="body">Isi</Label>
                                <Textarea
                                    id="body"
                                    rows={10}
                                    value={form.data.body}
                                    onChange={(e) =>
                                        form.setData('body', e.target.value)
                                    }
                                />
                                {form.errors.body && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.body}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="published_at">
                                    Tanggal Publikasi
                                </Label>
                                <Input
                                    id="published_at"
                                    type="date"
                                    value={form.data.published_at}
                                    onChange={(e) =>
                                        form.setData(
                                            'published_at',
                                            e.target.value,
                                        )
                                    }
                                />
                                {form.errors.published_at && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.published_at}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="is_published"
                                    checked={!!form.data.is_published}
                                    onCheckedChange={(c) =>
                                        form.setData('is_published', !!c)
                                    }
                                />
                                <Label htmlFor="is_published">
                                    Publikasikan
                                </Label>
                            </div>

                            <ImageUpload
                                label="Thumbnail"
                                name="thumbnail"
                                current={item?.thumbnail_url}
                                onChange={(file) =>
                                    form.setData('thumbnail', file)
                                }
                                error={form.errors.thumbnail}
                            />

                            <div className="flex gap-2">
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    Simpan
                                </Button>
                                <Button asChild variant="outline" type="button">
                                    <Link href={admin.berita.index().url}>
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

BeritaForm.layout = {
    breadcrumbs: [
        { title: 'Berita', href: admin.berita.index().url },
        { title: 'Form', href: '#' },
    ],
};
