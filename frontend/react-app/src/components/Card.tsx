import type { ReactNode, CSSProperties } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    style?: CSSProperties;
}

export default function Card({ children, className = '', hover = true, style }: CardProps) {
    const classes = `card ${hover ? 'hover:shadow-lg' : ''} ${className}`;

    return (
        <div className={classes} style={style}>
            {children}
        </div>
    );
}
