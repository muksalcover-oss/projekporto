'use client';

import {
    BarChart as RechartsBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from 'recharts';

interface BarChartProps {
    data: any[];
    xAxisKey: string;
    bars: {
        key: string;
        color: string;
        name?: string;
    }[];
    height?: number;
    layout?: 'horizontal' | 'vertical';
}

export default function BarChart({
    data,
    xAxisKey,
    bars,
    height = 300,
    layout = 'horizontal',
}: BarChartProps) {
    // Generate random bright colors if multiple bars share same key (categorical)
    const COLORS = ['#667eea', '#764ba2', '#4facfe', '#a18cd1', '#fa709a', '#fee140'];

    return (
        <div style={{ width: '100%', height }}>
            <ResponsiveContainer>
                <RechartsBarChart
                    layout={layout}
                    data={data}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--card-border)" />

                    {layout === 'horizontal' ? (
                        <>
                            <XAxis
                                dataKey={xAxisKey}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                                dy={10}
                            />
                            <YAxis
                                type="number"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                                dx={-10}
                                tickFormatter={(value) =>
                                    new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(value)
                                }
                            />
                        </>
                    ) : (
                        <>
                            <XAxis
                                type="number"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                            />
                            <YAxis
                                dataKey={xAxisKey}
                                type="category"
                                width={100}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                            />
                        </>
                    )}

                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                        contentStyle={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '10px' }} />

                    {bars.map((bar, index) => (
                        <Bar
                            key={bar.key}
                            dataKey={bar.key}
                            name={bar.name || bar.key}
                            fill={bar.color}
                            radius={layout === 'horizontal' ? [4, 4, 0, 0] : [0, 4, 4, 0]}
                            animationDuration={1500}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    ))}
                </RechartsBarChart>
            </ResponsiveContainer>
        </div>
    );
}
