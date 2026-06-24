import { Head } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';

type VisiMisiProps = {
    visi: string | null;
    misi: string[];
};

export default function VisiMisi({ visi, misi }: VisiMisiProps) {
    return (
        <>
            <Head title="Visi & Misi" />

            <PageHero
                title="Visi &amp; Misi"
                description="Arah dan komitmen Dinas Pertanian dalam membangun sektor pertanian."
                icon="bullseye"
            />

            <section className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 md:py-16">
                <Card className="overflow-hidden border-primary/30 bg-primary/5">
                    <CardContent className="p-8">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-lg text-primary-foreground">
                                <FaIcon name="eye" />
                            </span>
                            <h2 className="text-2xl font-bold text-foreground">
                                Visi
                            </h2>
                        </div>
                        <p className="text-lg leading-relaxed text-foreground">
                            {visi || 'Visi belum tersedia.'}
                        </p>
                    </CardContent>
                </Card>

                <div>
                    <div className="mb-6 flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-lg text-yellow-600">
                            <FaIcon name="list-check" />
                        </span>
                        <h2 className="text-2xl font-bold text-foreground">
                            Misi
                        </h2>
                    </div>

                    {misi.length > 0 ? (
                        <ol className="space-y-4">
                            {misi.map((item, index) => (
                                <li key={index}>
                                    <Card className="transition-shadow hover:shadow-md">
                                        <CardContent className="flex items-start gap-4 p-5">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                                                {index + 1}
                                            </span>
                                            <p className="pt-1 text-foreground">
                                                {item}
                                            </p>
                                            <FaIcon
                                                name="leaf"
                                                className="mt-1 ml-auto shrink-0 text-primary/40"
                                            />
                                        </CardContent>
                                    </Card>
                                </li>
                            ))}
                        </ol>
                    ) : (
                        <p className="text-muted-foreground">
                            Misi belum tersedia.
                        </p>
                    )}
                </div>
            </section>
        </>
    );
}
