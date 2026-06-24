import { Head } from '@inertiajs/react';
import { PageHero } from '@/components/public/page-hero';
import { Card, CardContent } from '@/components/ui/card';
import { initials } from '@/lib/public-format';
import type { OrganizationMember } from '@/types/models';

type StrukturProps = {
    members: OrganizationMember[];
};

export default function Struktur({ members }: StrukturProps) {
    const levels = Array.from(new Set(members.map((m) => m.level))).sort(
        (a, b) => a - b,
    );

    return (
        <>
            <Head title="Struktur Organisasi" />

            <PageHero
                title="Struktur Organisasi"
                description="Susunan pejabat dan jajaran Dinas Pertanian."
                icon="sitemap"
            />

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
                {members.length === 0 ? (
                    <p className="text-center text-muted-foreground">
                        Data struktur organisasi belum tersedia.
                    </p>
                ) : (
                    <div className="space-y-10">
                        {levels.map((level) => {
                            const row = members.filter(
                                (m) => m.level === level,
                            );

                            return (
                                <div
                                    key={level}
                                    className="relative flex flex-wrap justify-center gap-6"
                                >
                                    {level > 0 && (
                                        <span className="absolute -top-5 left-1/2 h-5 w-px -translate-x-1/2 bg-border" />
                                    )}
                                    {row.map((member) => (
                                        <MemberCard
                                            key={member.id}
                                            member={member}
                                            highlighted={level === 0}
                                        />
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </>
    );
}

function MemberCard({
    member,
    highlighted,
}: {
    member: OrganizationMember;
    highlighted: boolean;
}) {
    return (
        <Card
            className={
                'w-full max-w-xs text-center transition-shadow hover:shadow-lg sm:w-64' +
                (highlighted ? ' border-primary/40 bg-primary/5 shadow-md' : '')
            }
        >
            <CardContent className="flex flex-col items-center gap-3 p-6">
                {member.photo_url ? (
                    <img
                        src={member.photo_url}
                        alt={member.name}
                        className="h-24 w-24 rounded-full object-cover ring-4 ring-primary/10"
                    />
                ) : (
                    <span className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-green-800 text-2xl font-bold text-white ring-4 ring-primary/10">
                        {initials(member.name)}
                    </span>
                )}
                <div>
                    <p className="font-bold text-foreground">{member.name}</p>
                    <p className="mt-0.5 text-sm font-medium text-primary">
                        {member.position}
                    </p>
                    {member.nip && (
                        <p className="mt-1 text-xs text-muted-foreground">
                            NIP. {member.nip}
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
