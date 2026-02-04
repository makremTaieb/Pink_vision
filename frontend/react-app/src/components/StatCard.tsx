import type { LucideIcon } from 'lucide-react';
import Card from './Card';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
}

export default function StatCard({ title, value, icon: Icon, trend, color = 'primary' }: StatCardProps) {
    const colorMap = {
        primary: 'var(--primary-600)',
        secondary: 'var(--secondary-600)',
        success: 'var(--success-600)',
        warning: 'var(--warning-600)',
        error: 'var(--error-600)',
    };

    const bgColorMap = {
        primary: 'var(--primary-50)',
        secondary: 'var(--secondary-50)',
        success: 'var(--success-50)',
        warning: 'var(--warning-50)',
        error: 'var(--error-50)',
    };

    return (
        <Card className="animate-fadeIn">
            <div className="flex items-start justify-between">
                <div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', marginBottom: 'var(--space-2)' }}>
                        {title}
                    </p>
                    <h3 style={{ fontSize: 'var(--text-3xl)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)' }}>
                        {value}
                    </h3>
                    {trend && (
                        <p style={{
                            fontSize: 'var(--text-sm)',
                            color: trend.isPositive ? 'var(--success-600)' : 'var(--error-600)',
                            marginTop: 'var(--space-2)'
                        }}>
                            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                        </p>
                    )}
                </div>
                <div
                    style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-lg)',
                        backgroundColor: bgColorMap[color],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Icon size={24} style={{ color: colorMap[color] }} />
                </div>
            </div>
        </Card>
    );
}
