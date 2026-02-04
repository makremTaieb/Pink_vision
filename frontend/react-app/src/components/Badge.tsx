import type { ReactNode } from 'react';

interface BadgeProps {
    children: ReactNode;
    variant?: 'success' | 'warning' | 'error' | 'primary' | 'secondary';
    className?: string;
}

export default function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
    const classes = `badge badge-${variant} ${className}`;

    return (
        <span className={classes}>
            {children}
        </span>
    );
}
