import { Head, useForm } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import kontak from '@/routes/kontak';

type ContactInfo = {
    alamat: string | null;
    telepon: string | null;
    email: string | null;
    maps: string | null;
    facebook: string | null;
    instagram: string | null;
    youtube: string | null;
};

export default function Kontak({ contact }: { contact: ContactInfo }) {
    const form = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(kontak.store().url, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    const infoItems = [
        { icon: 'location-dot', label: 'Alamat', value: contact.alamat },
        { icon: 'phone', label: 'Telepon', value: contact.telepon },
        { icon: 'envelope', label: 'Email', value: contact.email },
    ].filter((i) => i.value);

    const socials = [
        { name: 'facebook', href: contact.facebook },
        { name: 'instagram', href: contact.instagram },
        { name: 'youtube', href: contact.youtube },
    ].filter((s) => s.href);

    return (
        <>
            <Head title="Kontak" />
            <PageHero
                title="Hubungi Kami"
                description="Sampaikan pertanyaan, saran, atau aspirasi Anda kepada Dinas Pertanian TPH Provinsi Sumatera Selatan."
                icon="headset"
            />

            <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-5">
                <div className="space-y-6 lg:col-span-2">
                    <div className="space-y-4">
                        {infoItems.map((item) => (
                            <div key={item.label} className="flex items-start gap-3">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <FaIcon name={item.icon} className="size-4" />
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                                    <p className="text-sm text-muted-foreground">{item.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {socials.length > 0 && (
                        <div className="flex gap-2">
                            {socials.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.href as string}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                                >
                                    <FaIcon name={s.name} type="brands" className="size-4" />
                                </a>
                            ))}
                        </div>
                    )}

                    {contact.maps && (
                        <div
                            className="overflow-hidden rounded-xl border border-border [&_iframe]:h-64 [&_iframe]:w-full"
                            dangerouslySetInnerHTML={{ __html: contact.maps }}
                        />
                    )}
                </div>

                <Card className="lg:col-span-3">
                    <CardContent className="p-6">
                        <form onSubmit={submit} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Nama</Label>
                                    <Input
                                        id="name"
                                        value={form.data.name}
                                        onChange={(e) => form.setData('name', e.target.value)}
                                        placeholder="Nama lengkap"
                                        required
                                    />
                                    {form.errors.name && (
                                        <p className="text-sm text-destructive">{form.errors.name}</p>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={form.data.email}
                                        onChange={(e) => form.setData('email', e.target.value)}
                                        placeholder="email@contoh.com"
                                        required
                                    />
                                    {form.errors.email && (
                                        <p className="text-sm text-destructive">{form.errors.email}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Telepon (opsional)</Label>
                                    <Input
                                        id="phone"
                                        value={form.data.phone}
                                        onChange={(e) => form.setData('phone', e.target.value)}
                                        placeholder="08xxxxxxxxxx"
                                    />
                                    {form.errors.phone && (
                                        <p className="text-sm text-destructive">{form.errors.phone}</p>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="subject">Subjek</Label>
                                    <Input
                                        id="subject"
                                        value={form.data.subject}
                                        onChange={(e) => form.setData('subject', e.target.value)}
                                        placeholder="Perihal pesan"
                                        required
                                    />
                                    {form.errors.subject && (
                                        <p className="text-sm text-destructive">{form.errors.subject}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="message">Pesan</Label>
                                <Textarea
                                    id="message"
                                    rows={6}
                                    value={form.data.message}
                                    onChange={(e) => form.setData('message', e.target.value)}
                                    placeholder="Tuliskan pesan Anda..."
                                    required
                                />
                                {form.errors.message && (
                                    <p className="text-sm text-destructive">{form.errors.message}</p>
                                )}
                            </div>

                            <Button type="submit" disabled={form.processing}>
                                {form.processing && <Spinner />}
                                <FaIcon name="paper-plane" className="mr-1.5 size-3.5" />
                                Kirim Pesan
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </section>
        </>
    );
}
