import { Head } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { SectionHeading } from '@/components/public/section-heading';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatRupiah, stripHtml } from '@/lib/public-format';
import { cn } from '@/lib/utils';
import type { WorkProgram } from '@/types/models';

type ProgramKerjaProps = {
    programs: WorkProgram[];
};

const STATUS_STYLES: Record<string, string> = {
    perencanaan:
        'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    berjalan:
        'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',
    selesai:
        'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
};

function StatusBadge({ status }: { status: string }) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
                STATUS_STYLES[status] ?? 'bg-muted text-muted-foreground',
            )}
        >
            {status}
        </span>
    );
}

export default function ProgramKerja({ programs }: ProgramKerjaProps) {
    const featured = programs.filter((p) => p.is_featured);
    const rest = programs.filter((p) => !p.is_featured);

    return (
        <>
            <Head title="Program Kerja" />

            <PageHero
                title="Program Kerja"
                description="Rencana dan kegiatan strategis Dinas Pertanian."
                icon="list-check"
            />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
                {programs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
                        <FaIcon
                            name="list-check"
                            className="mb-4 text-4xl text-muted-foreground/40"
                        />
                        <p className="font-medium text-foreground">
                            Belum ada program kerja.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-14">
                        {featured.length > 0 && (
                            <div>
                                <SectionHeading
                                    align="left"
                                    eyebrow="Prioritas"
                                    title="Program Unggulan"
                                />
                                <div className="mt-8 grid gap-6 md:grid-cols-2">
                                    {featured.map((program) => (
                                        <Card
                                            key={program.id}
                                            className="border-primary/30 bg-primary/5 transition-shadow hover:shadow-lg"
                                        >
                                            <CardContent className="space-y-4 p-7">
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl text-primary-foreground">
                                                        <FaIcon
                                                            name={
                                                                program.icon ||
                                                                'seedling'
                                                            }
                                                        />
                                                    </span>
                                                    <div className="flex flex-col items-end gap-2">
                                                        <Badge variant="outline">
                                                            {program.year}
                                                        </Badge>
                                                        <StatusBadge
                                                            status={
                                                                program.status
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                                <h3 className="text-lg font-bold text-foreground">
                                                    {program.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    {stripHtml(
                                                        program.description,
                                                        200,
                                                    )}
                                                </p>
                                                {program.budget && (
                                                    <p className="text-sm font-semibold text-primary">
                                                        <FaIcon
                                                            name="sack-dollar"
                                                            className="mr-1.5"
                                                        />
                                                        {formatRupiah(
                                                            program.budget,
                                                        )}
                                                    </p>
                                                )}
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}

                        {rest.length > 0 && (
                            <div>
                                {featured.length > 0 && (
                                    <SectionHeading
                                        align="left"
                                        eyebrow="Lainnya"
                                        title="Seluruh Program"
                                    />
                                )}
                                <div
                                    className={cn(
                                        'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
                                        featured.length > 0 && 'mt-8',
                                    )}
                                >
                                    {rest.map((program) => (
                                        <Card
                                            key={program.id}
                                            className="h-full transition-shadow hover:shadow-lg"
                                        >
                                            <CardContent className="space-y-3 p-6">
                                                <div className="flex items-start justify-between gap-3">
                                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                                                        <FaIcon
                                                            name={
                                                                program.icon ||
                                                                'seedling'
                                                            }
                                                        />
                                                    </span>
                                                    <Badge variant="outline">
                                                        {program.year}
                                                    </Badge>
                                                </div>
                                                <h3 className="font-semibold text-foreground">
                                                    {program.title}
                                                </h3>
                                                <StatusBadge
                                                    status={program.status}
                                                />
                                                <p className="text-sm text-muted-foreground">
                                                    {stripHtml(
                                                        program.description,
                                                        140,
                                                    )}
                                                </p>
                                                {program.budget && (
                                                    <p className="text-sm font-medium text-primary">
                                                        {formatRupiah(
                                                            program.budget,
                                                        )}
                                                    </p>
                                                )}
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </>
    );
}
