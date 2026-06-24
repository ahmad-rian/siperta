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
import type { WorkProgram } from '@/types';

type Props = {
    item?: WorkProgram;
};

const STATUSES = ['perencanaan', 'berjalan', 'selesai'];

export default function ProgramForm({ item }: Props) {
    const form = useForm({
        title: item?.title ?? '',
        description: item?.description ?? '',
        icon: item?.icon ?? '',
        year: item?.year ?? new Date().getFullYear(),
        budget: item?.budget ?? '',
        status: item?.status ?? 'perencanaan',
        sort_order: item?.sort_order ?? 0,
        is_featured: item?.is_featured ?? false,
        image: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { forceFormData: true, preserveScroll: true } as const;
        if (item) {
            form.transform((d) => ({ ...d, _method: 'put' }));
            form.post(admin.program.update(item).url, opts);
        } else {
            form.post(admin.program.store().url, opts);
        }
    };

    return (
        <>
            <Head title={item ? 'Edit Program' : 'Tambah Program'} />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.program.index().url}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {item ? 'Edit Program Kerja' : 'Tambah Program Kerja'}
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
                                <Label htmlFor="description">Deskripsi</Label>
                                <Textarea
                                    id="description"
                                    rows={5}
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

                            <div className="grid gap-2">
                                <Label htmlFor="icon">Ikon</Label>
                                <Input
                                    id="icon"
                                    value={form.data.icon}
                                    onChange={(e) =>
                                        form.setData('icon', e.target.value)
                                    }
                                />
                                <p className="text-xs text-muted-foreground">
                                    Nama ikon Font Awesome, mis. seedling
                                </p>
                                {form.errors.icon && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.icon}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="grid gap-2">
                                    <Label htmlFor="year">Tahun</Label>
                                    <Input
                                        id="year"
                                        type="number"
                                        value={form.data.year}
                                        onChange={(e) =>
                                            form.setData(
                                                'year',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                    {form.errors.year && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.year}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="budget">Anggaran</Label>
                                    <Input
                                        id="budget"
                                        type="number"
                                        step="any"
                                        value={form.data.budget}
                                        onChange={(e) =>
                                            form.setData(
                                                'budget',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {form.errors.budget && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.budget}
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

                            <div className="grid gap-2">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={form.data.status}
                                    onValueChange={(v) =>
                                        form.setData('status', v)
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {STATUSES.map((s) => (
                                            <SelectItem key={s} value={s}>
                                                <span className="capitalize">
                                                    {s}
                                                </span>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {form.errors.status && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.status}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="is_featured"
                                    checked={!!form.data.is_featured}
                                    onCheckedChange={(c) =>
                                        form.setData('is_featured', !!c)
                                    }
                                />
                                <Label htmlFor="is_featured">
                                    Program Unggulan
                                </Label>
                            </div>

                            <ImageUpload
                                label="Gambar"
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
                                    <Link href={admin.program.index().url}>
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

ProgramForm.layout = {
    breadcrumbs: [
        { title: 'Program Kerja', href: admin.program.index().url },
        { title: 'Form', href: '#' },
    ],
};
