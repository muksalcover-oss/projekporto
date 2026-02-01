import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    variant?: 'glass' | 'solid';
    hover?: boolean;
}

export default function Card({
    children,
    className = '',
    variant = 'glass',
    hover = true,
}: CardProps) {
    const variantStyles = {
        glass: 'glass',
        solid: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
    };

    const hoverStyle = hover ? 'hover-glow hover:scale-[1.02]' : '';

    return (
        <div
            className={`${variantStyles[variant]} rounded-xl p-6 transition-smooth ${hoverStyle} ${className}`}
        >
            {children}
        </div>
    );
}
