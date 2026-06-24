import { Head, Link, useForm } from '@inertiajs/react';
import { ImageUpload } from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import type { Commodity } from '@/types';

type Props = {
    item?: Commodity;
};

type ProductionRow = {
    year: number | string;
    harvest_area: number | string;
    production: number | string;
    productivity: number | string;
};

const TYPES = ['Pangan', 'Hortikultura', 'Perkebunan'];

export default function KomoditasForm({ item }: Props) {
    const form = useForm({
        name: item?.name ?? '',
        type: item?.type ?? 'Pangan',
        unit: item?.unit ?? 'ton',
        description: item?.description ?? '',
        image: null as File | null,
        productions: (item?.productions ?? []).map((p) => ({
            year: p.year,
            harvest_area: p.harvest_area,
            production: p.production,
            productivity: p.productivity,
        })) as ProductionRow[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { forceFormData: true, preserveScroll: true } as const;
        if (item) {
            form.transform((d) => ({ ...d, _method: 'put' }));
            form.post(admin.komoditas.update(item).url, opts);
        } else {
            form.post(admin.komoditas.store().url, opts);
        }
    };

    const addRow = () => {
        form.setData('productions', [
            ...form.data.productions,
            {
                year: new Date().getFullYear(),
                harvest_area: 0,
                production: 0,
                productivity: 0,
            },
        ]);
    };

    const removeRow = (index: number) => {
        form.setData(
            'productions',
            form.data.productions.filter((_, i) => i !== index),
        );
    };

    const updateRow = (
        index: number,
        key: keyof ProductionRow,
        value: string,
    ) => {
        const next = form.data.productions.map((row, i) =>
            i === index ? { ...row, [key]: value } : row,
        );
        form.setData('productions', next);
    };

    return (
        <>
            <Head title={item ? 'Edit Komoditas' : 'Tambah Komoditas'} />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.komoditas.index().url}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {item ? 'Edit Komoditas' : 'Tambah Komoditas'}
                    </h1>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <Card>
                        <CardContent className="grid gap-5 pt-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama</Label>
                                <Input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                />
                                {form.errors.name && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="type">Jenis</Label>
                                    <Select
                                        value={form.data.type}
                                        onValueChange={(v) =>
                                            form.setData('type', v)
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Pilih jenis" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {TYPES.map((t) => (
                                                <SelectItem key={t} value={t}>
                                                    {t}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.type && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.type}
                                        </p>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="unit">Satuan</Label>
                                    <Input
                                        id="unit"
                                        value={form.data.unit}
                                        onChange={(e) =>
                                            form.setData('unit', e.target.value)
                                        }
                                    />
                                    {form.errors.unit && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.unit}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Deskripsi</Label>
                                <Textarea
                                    id="description"
                                    rows={4}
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

                            <ImageUpload
                                label="Gambar"
                                name="image"
                                current={item?.image_url}
                                onChange={(file) => form.setData('image', file)}
                                error={form.errors.image}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Data Produksi</CardTitle>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addRow}
                            >
                                <FaIcon name="plus" />
                                Tambah Baris
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {form.data.productions.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada data produksi.
                                </p>
                            )}
                            {form.data.productions.map((row, index) => (
                                <div
                                    key={index}
                                    className="grid grid-cols-1 gap-3 sm:grid-cols-5"
                                >
                                    <div className="grid gap-1">
                                        <Label className="text-xs">Tahun</Label>
                                        <Input
                                            type="number"
                                            value={row.year}
                                            onChange={(e) =>
                                                updateRow(
                                                    index,
                                                    'year',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-1">
                                        <Label className="text-xs">
                                            Luas Panen
                                        </Label>
                                        <Input
                                            type="number"
                                            step="any"
                                            value={row.harvest_area}
                                            onChange={(e) =>
                                                updateRow(
                                                    index,
                                                    'harvest_area',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-1">
                                        <Label className="text-xs">
                                            Produksi
                                        </Label>
                                        <Input
                                            type="number"
                                            step="any"
                                            value={row.production}
                                            onChange={(e) =>
                                                updateRow(
                                                    index,
                                                    'production',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-1">
                                        <Label className="text-xs">
                                            Produktivitas
                                        </Label>
                                        <Input
                                            type="number"
                                            step="any"
                                            value={row.productivity}
                                            onChange={(e) =>
                                                updateRow(
                                                    index,
                                                    'productivity',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="flex items-end">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => removeRow(index)}
                                        >
                                            <FaIcon name="trash" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                            {form.errors.productions && (
                                <p className="text-sm text-destructive">
                                    {form.errors.productions}
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={form.processing}>
                            Simpan
                        </Button>
                        <Button asChild variant="outline" type="button">
                            <Link href={admin.komoditas.index().url}>
                                Batal
                            </Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

KomoditasForm.layout = {
    breadcrumbs: [
        { title: 'Komoditas', href: admin.komoditas.index().url },
        { title: 'Form', href: '#' },
    ],
};
