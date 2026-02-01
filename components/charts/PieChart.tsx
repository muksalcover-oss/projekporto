'use client';

import {
    PieChart as RechartsPieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

interface PieChartProps {
    data: any[];
    dataKey: string;
    nameKey: string;
    height?: number;
}

export default function PieChart({
    data,
    dataKey,
    nameKey,
    height = 300,
}: PieChartProps) {
    const COLORS = ['#667eea', '#764ba2', '#4facfe', '#a18cd1', '#fa709a', '#fee140', '#10b981'];

    return (
        <div style={{ width: '100%', height }}>
            <ResponsiveContainer>
                <RechartsPieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey={dataKey}
                        nameKey={nameKey}
                        label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                        labelLine={false}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px',
                            backdropFilter: 'blur(10px)',
                        }}
                    />
                    <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                </RechartsPieChart>
            </ResponsiveContainer>
        </div>
    );
}
