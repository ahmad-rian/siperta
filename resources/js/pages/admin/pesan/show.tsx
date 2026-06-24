import { Head, Link } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { Separator } from '@/components/ui/separator';
import admin from '@/routes/admin';
import type { ContactMessage } from '@/types';

type Props = {
    item: ContactMessage;
};

export default function PesanShow({ item }: Props) {
    const mailto = `mailto:${item.email}?subject=${encodeURIComponent('Re: ' + item.subject)}`;

    return (
        <>
            <Head title="Detail Pesan" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex items-center gap-3">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={admin.pesan.index().url}>
                            <FaIcon name="arrow-left" />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Detail Pesan
                    </h1>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader className="flex flex-row items-start justify-between gap-4">
                        <CardTitle>{item.subject}</CardTitle>
                        {item.is_read ? (
                            <Badge variant="outline">Dibaca</Badge>
                        ) : (
                            <Badge className="bg-emerald-600">Baru</Badge>
                        )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-3 text-sm sm:grid-cols-2">
                            <div>
                                <p className="text-muted-foreground">Nama</p>
                                <p className="font-medium">{item.name}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground">Email</p>
                                <a
                                    href={`mailto:${item.email}`}
                                    className="font-medium text-primary underline"
                                >
                                    {item.email}
                                </a>
                            </div>
                            <div>
                                <p className="text-muted-foreground">Telepon</p>
                                <p className="font-medium">
                                    {item.phone ?? '-'}
                                </p>
                            </div>
                            <div>
                                <p className="text-muted-foreground">Tanggal</p>
                                <p className="font-medium">
                                    {new Date(item.created_at).toLocaleString(
                                        'id-ID',
                                    )}
                                </p>
                            </div>
                        </div>

                        <Separator />

                        <div>
                            <p className="mb-1 text-muted-foreground">Pesan</p>
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                {item.message}
                            </p>
                        </div>

                        <Separator />

                        <Button asChild>
                            <a href={mailto}>
                                <FaIcon name="reply" />
                                Balas via Email
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

PesanShow.layout = {
    breadcrumbs: [
        { title: 'Pesan Masuk', href: admin.pesan.index().url },
        { title: 'Detail', href: '#' },
    ],
};
