import { Head, Link } from '@inertiajs/react';
import { ProductionLineChart } from '@/components/charts';
import { PageHero } from '@/components/public/page-hero';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaIcon } from '@/components/ui/fa-icon';
import { formatNumber } from '@/lib/public-format';
import komoditas from '@/routes/komoditas';
import type { Commodity, CommodityProduction } from '@/types/models';

type KomoditasShowProps = {
    commodity: Commodity;
    productions: CommodityProduction[];
};

export default function KomoditasShow({
    commodity,
    productions,
}: KomoditasShowProps) {
    const chartData = productions.map((p) => ({
        year: String(p.year),
        total: Number(p.production),
    }));

    return (
        <>
            <Head title={commodity.name} />

            <PageHero
                title={commodity.name}
                description={commodity.description ?? undefined}
                icon="wheat-awn"
            />

            <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 md:py-16">
                <Link
                    href={komoditas.index()}
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                    <FaIcon name="arrow-left" className="mr-2" />
                    Kembali ke Komoditas
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="capitalize">
                        {commodity.type}
                    </Badge>
                    <Badge variant="outline">Satuan: {commodity.unit}</Badge>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FaIcon
                                name="chart-line"
                                className="text-primary"
                            />
                            Tren Produksi
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {chartData.length > 0 ? (
                            <ProductionLineChart
                                data={chartData}
                                xKey="year"
                                yKey="total"
                            />
                        ) : (
                            <p className="py-10 text-center text-muted-foreground">
                                Data produksi belum tersedia.
                            </p>
                        )}
                    </CardContent>
                </Card>

                {productions.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FaIcon name="table" className="text-primary" />
                                Data Tahunan
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-border text-left text-muted-foreground">
                                            <th className="px-3 py-2 font-medium">
                                                Tahun
                                            </th>
                                            <th className="px-3 py-2 text-right font-medium">
                                                Luas Panen (ha)
                                            </th>
                                            <th className="px-3 py-2 text-right font-medium">
                                                Produksi (ton)
                                            </th>
                                            <th className="px-3 py-2 text-right font-medium">
                                                Produktivitas (kw/ha)
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productions.map((p) => (
                                            <tr
                                                key={p.id}
                                                className="border-b border-border/60 last:border-0"
                                            >
                                                <td className="px-3 py-2 font-medium text-foreground">
                                                    {p.year}
                                                </td>
                                                <td className="px-3 py-2 text-right text-foreground">
                                                    {formatNumber(
                                                        p.harvest_area,
                                                    )}
                                                </td>
                                                <td className="px-3 py-2 text-right text-foreground">
                                                    {formatNumber(p.production)}
                                                </td>
                                                <td className="px-3 py-2 text-right text-foreground">
                                                    {formatNumber(
                                                        p.productivity,
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </section>
        </>
    );
}
