'use client';

import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Area,
    AreaChart,
} from 'recharts';

interface LineChartProps {
    data: any[];
    xAxisKey: string;
    lines: {
        key: string;
        color: string;
        name?: string;
    }[];
    height?: number;
    showGrid?: boolean;
}

export default function LineChart({
    data,
    xAxisKey,
    lines,
    height = 300,
    showGrid = true,
}: LineChartProps) {
    return (
        <div style={{ width: '100%', height }}>
            <ResponsiveContainer>
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                    <defs>
                        {lines.map((line, index) => (
                            <linearGradient key={line.key} id={`color${line.key}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={line.color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={line.color} stopOpacity={0} />
                            </linearGradient>
                        ))}
                    </defs>
                    {showGrid && <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--card-border)" />}
                    <XAxis
                        dataKey={xAxisKey}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                        dx={-10}
                        tickFormatter={(value) =>
                            new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(value)
                        }
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        }}
                        formatter={(value: number | undefined) =>
                            typeof value === 'number' ? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value) : ''
                        }
                    />
                    <Legend />
                    {lines.map((line) => (
                        <Area
                            key={line.key}
                            type="monotone"
                            dataKey={line.key}
                            name={line.name || line.key}
                            stroke={line.color}
                            strokeWidth={3}
                            fillOpacity={1}
                            fill={`url(#color${line.key})`}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            animationDuration={1500}
                        />
                    ))}
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
