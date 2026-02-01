import { LucideIcon } from 'lucide-react';
import Card from './Card';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    change?: number;
    changeLabel?: string;
    iconColor?: string;
}

export default function StatCard({
    title,
    value,
    icon: Icon,
    change,
    changeLabel = 'vs last period',
    iconColor = 'text-purple-600',
}: StatCardProps) {
    const isPositive = change !== undefined && change >= 0;

    return (
        <Card variant="glass" hover={true}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        {title}
                    </p>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {value}
                    </h3>
                    {change !== undefined && (
                        <div className="flex items-center gap-1">
                            <span
                                className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'
                                    }`}
                            >
                                {isPositive ? '↑' : '↓'} {Math.abs(change)}%
                            </span>
                            <span className="text-xs text-gray-500">{changeLabel}</span>
                        </div>
                    )}
                </div>
                <div
                    className={`${iconColor} bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 p-3 rounded-lg`}
                >
                    <Icon className="h-6 w-6" />
                </div>
            </div>
        </Card>
    );
}
