import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import admin from '@/routes/admin';

type Role = {
    id: number;
    name: string;
    permissions: string[];
    is_protected: boolean;
};

type Props = {
    role?: Role;
    permissions: string[];
};

export default function RoleForm({ role, permissions }: Props) {
    const form = useForm<{ name: string; permissions: string[] }>({
        name: role?.name ?? '',
        permissions: role?.permissions ?? [],
    });

    const toggle = (perm: string) => {
        form.setData(
            'permissions',
            form.data.permissions.includes(perm)
                ? form.data.permissions.filter((p) => p !== perm)
                : [...form.data.permissions, perm],
        );
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (role) {
            form.put(admin.roles.update(role.id).url, { preserveScroll: true });
        } else {
            form.post(admin.roles.store().url, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title={role ? 'Edit Role' : 'Tambah Role'} />
            <form onSubmit={submit} className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.roles.index()}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {role ? 'Edit Role' : 'Tambah Role'}
                    </h1>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Detail Role</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid max-w-md gap-2">
                            <Label htmlFor="name">Nama Role</Label>
                            <Input
                                id="name"
                                value={form.data.name}
                                onChange={(e) => form.setData('name', e.target.value)}
                                disabled={role?.is_protected}
                                placeholder="mis. editor"
                            />
                            {role?.is_protected && (
                                <p className="text-xs text-muted-foreground">
                                    Nama role inti tidak dapat diubah, namun izinnya tetap dapat dikelola.
                                </p>
                            )}
                            {form.errors.name && <p className="text-sm text-destructive">{form.errors.name}</p>}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Hak Akses ({form.data.permissions.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {permissions.map((perm) => (
                                <label
                                    key={perm}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-accent/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                                >
                                    <Checkbox
                                        checked={form.data.permissions.includes(perm)}
                                        onCheckedChange={() => toggle(perm)}
                                    />
                                    <span className="text-sm capitalize">{perm}</span>
                                </label>
                            ))}
                        </div>
                        {form.errors.permissions && (
                            <p className="mt-2 text-sm text-destructive">{form.errors.permissions}</p>
                        )}
                    </CardContent>
                </Card>

                <div className="flex gap-3">
                    <Button type="submit" disabled={form.processing}>
                        {form.processing && <Spinner />}
                        Simpan
                    </Button>
                    <Button asChild variant="outline">
                        <Link href={admin.roles.index()}>Batal</Link>
                    </Button>
                </div>
            </form>
        </>
    );
}

RoleForm.layout = {
    breadcrumbs: [
        { title: 'Role & Akses', href: admin.roles.index().url },
        { title: 'Form', href: '#' },
    ],
};
