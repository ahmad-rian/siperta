import { Head } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';

type ProfilProps = {
    sejarah: string | null;
    tupoksi: string | null;
};

export default function Profil({ sejarah, tupoksi }: ProfilProps) {
    return (
        <>
            <Head title="Profil Dinas" />

            <PageHero
                title="Profil Dinas"
                description="Mengenal sejarah serta tugas pokok dan fungsi Dinas Pertanian."
                icon="building-columns"
            />

            <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 md:py-16">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <FaIcon name="book-open" className="text-primary" />
                            Sejarah
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {sejarah ? (
                            <div
                                className="prose prose-green dark:prose-invert max-w-none text-foreground"
                                dangerouslySetInnerHTML={{ __html: sejarah }}
                            />
                        ) : (
                            <p className="text-muted-foreground">
                                Informasi belum tersedia.
                            </p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <FaIcon name="bullseye" className="text-primary" />
                            Tugas Pokok &amp; Fungsi
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {tupoksi ? (
                            <div
                                className="prose prose-green dark:prose-invert max-w-none text-foreground"
                                dangerouslySetInnerHTML={{ __html: tupoksi }}
                            />
                        ) : (
                            <p className="text-muted-foreground">
                                Informasi belum tersedia.
                            </p>
                        )}
                    </CardContent>
                </Card>
            </section>
        </>
    );
}
