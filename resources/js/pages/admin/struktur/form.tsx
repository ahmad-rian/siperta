import { Head, Link, useForm } from '@inertiajs/react';
import { ImageUpload } from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
import admin from '@/routes/admin';
import type { OrganizationMember } from '@/types';

type Parent = { id: number; name: string; position: string };

type Props = {
    item?: OrganizationMember;
    parents: Parent[];
};

const NO_PARENT = 'none';

export default function StrukturForm({ item, parents }: Props) {
    const form = useForm({
        name: item?.name ?? '',
        position: item?.position ?? '',
        nip: item?.nip ?? '',
        parent_id: item?.parent_id ? String(item.parent_id) : '',
        level: item?.level ?? 0,
        sort_order: item?.sort_order ?? 0,
        photo: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opts = { forceFormData: true, preserveScroll: true } as const;
        if (item) {
            form.transform((d) => ({ ...d, _method: 'put' }));
            form.post(admin.struktur.update(item).url, opts);
        } else {
            form.post(admin.struktur.store().url, opts);
        }
    };

    const availableParents = parents.filter((p) => p.id !== item?.id);

    return (
        <>
            <Head title={item ? 'Edit Anggota' : 'Tambah Anggota'} />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.struktur.index().url}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {item
                            ? 'Edit Anggota Struktur'
                            : 'Tambah Anggota Struktur'}
                    </h1>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        <form onSubmit={submit} className="grid gap-5">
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

                            <div className="grid gap-2">
                                <Label htmlFor="position">Jabatan</Label>
                                <Input
                                    id="position"
                                    value={form.data.position}
                                    onChange={(e) =>
                                        form.setData('position', e.target.value)
                                    }
                                />
                                {form.errors.position && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.position}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="nip">NIP</Label>
                                <Input
                                    id="nip"
                                    value={form.data.nip}
                                    onChange={(e) =>
                                        form.setData('nip', e.target.value)
                                    }
                                />
                                {form.errors.nip && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.nip}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="parent_id">Atasan</Label>
                                <Select
                                    value={
                                        form.data.parent_id === ''
                                            ? NO_PARENT
                                            : form.data.parent_id
                                    }
                                    onValueChange={(v) =>
                                        form.setData(
                                            'parent_id',
                                            v === NO_PARENT ? '' : v,
                                        )
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih atasan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value={NO_PARENT}>
                                            Tidak ada (Pucuk)
                                        </SelectItem>
                                        {availableParents.map((p) => (
                                            <SelectItem
                                                key={p.id}
                                                value={String(p.id)}
                                            >
                                                {p.name} — {p.position}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {form.errors.parent_id && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.parent_id}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="level">Level</Label>
                                    <Input
                                        id="level"
                                        type="number"
                                        value={form.data.level}
                                        onChange={(e) =>
                                            form.setData(
                                                'level',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                    {form.errors.level && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.level}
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
                                label="Foto"
                                name="photo"
                                current={item?.photo_url}
                                onChange={(file) => form.setData('photo', file)}
                                error={form.errors.photo}
                            />

                            <div className="flex gap-2">
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    Simpan
                                </Button>
                                <Button asChild variant="outline" type="button">
                                    <Link href={admin.struktur.index().url}>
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

StrukturForm.layout = {
    breadcrumbs: [
        { title: 'Struktur Organisasi', href: admin.struktur.index().url },
        { title: 'Form', href: '#' },
    ],
};
