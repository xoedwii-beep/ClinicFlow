import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, icon, trend, trendValue, color }) => {
    // Map color names to CSS variables or classes
    const colorMap = {
        blue: 'var(--color-primary)',
        green: 'var(--color-success)',
        amber: 'var(--color-warning)',
        red: 'var(--color-danger)',
    };

    const bgMap = {
        blue: 'var(--color-primary-light)',
        green: 'var(--color-success-light)',
        amber: 'var(--color-warning-light)',
        red: 'var(--color-danger-light)',
    };

    const IconComponent = icon;

    return (
        <div className="card stat-card">
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-md)' }}>
                <div>
                    <p className="text-muted" style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>{title}</p>
                    <h3 style={{ fontSize: '2rem', margin: '0' }}>{value}</h3>
                </div>
                <div style={{
                    backgroundColor: bgMap[color] || bgMap.blue,
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    color: colorMap[color] || colorMap.blue
                }}>
                    {IconComponent && <IconComponent size={24} />}
                </div>
            </div>

            {trend && (
                <div className="flex items-center" style={{ fontSize: 'var(--font-size-sm)' }}>
                    <span className="flex items-center" style={{
                        color: trend === 'up' ? 'var(--color-success)' : 'var(--color-danger)',
                        fontWeight: 'var(--font-weight-medium)',
                        marginRight: 'var(--spacing-sm)'
                    }}>
                        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {trendValue}
                    </span>
                    <span className="text-muted">vs last day</span>
                </div>
            )}
        </div>
    );
};

export default StatCard;
