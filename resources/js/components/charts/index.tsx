import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

const CHART_COLORS = [
    'var(--color-chart-1)',
    'var(--color-chart-2)',
    'var(--color-chart-3)',
    'var(--color-chart-4)',
    'var(--color-chart-5)',
];

const axisProps = {
    stroke: 'var(--color-muted-foreground)',
    fontSize: 12,
    tickLine: false,
    axisLine: false,
};

const tooltipStyle = {
    backgroundColor: 'var(--color-popover)',
    border: '1px solid var(--color-border)',
    borderRadius: '0.5rem',
    color: 'var(--color-popover-foreground)',
    fontSize: '0.8rem',
};

function compact(value: number): string {
    return new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(value);
}

type SeriesPoint = Record<string, string | number>;

export function ProductionAreaChart({
    data,
    xKey,
    yKey,
}: {
    data: SeriesPoint[];
    xKey: string;
    yKey: string;
}) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="fillArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.5} />
                        <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0.05} />
                    </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis dataKey={xKey} {...axisProps} />
                <YAxis tickFormatter={compact} {...axisProps} />
                <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => new Intl.NumberFormat('id-ID').format(v)}
                />
                <Area
                    type="monotone"
                    dataKey={yKey}
                    stroke="var(--color-chart-1)"
                    strokeWidth={2}
                    fill="url(#fillArea)"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}

export function ProductionLineChart({
    data,
    xKey,
    yKey,
}: {
    data: SeriesPoint[];
    xKey: string;
    yKey: string;
}) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis dataKey={xKey} {...axisProps} />
                <YAxis tickFormatter={compact} {...axisProps} />
                <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => new Intl.NumberFormat('id-ID').format(v)}
                />
                <Line
                    type="monotone"
                    dataKey={yKey}
                    stroke="var(--color-chart-1)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-chart-1)' }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}

export function CommodityBarChart({
    data,
    xKey,
    yKey,
}: {
    data: SeriesPoint[];
    xKey: string;
    yKey: string;
}) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis dataKey={xKey} {...axisProps} interval={0} angle={-25} textAnchor="end" height={60} />
                <YAxis tickFormatter={compact} {...axisProps} />
                <Tooltip
                    cursor={{ fill: 'var(--color-muted)' }}
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => new Intl.NumberFormat('id-ID').format(v)}
                />
                <Bar dataKey={yKey} radius={[6, 6, 0, 0]}>
                    {data.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

export function TypePieChart({
    data,
    nameKey,
    valueKey,
}: {
    data: SeriesPoint[];
    nameKey: string;
    valueKey: string;
}) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={data}
                    dataKey={valueKey}
                    nameKey={nameKey}
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                >
                    {data.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
            </PieChart>
        </ResponsiveContainer>
    );
}
