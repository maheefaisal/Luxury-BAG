import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon }) => {
    return (
        <div style={{
            backgroundColor: 'var(--color-bg-primary)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{title}</span>
                {Icon && <Icon size={20} color="var(--color-accent)" />}
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: '600', fontFamily: 'var(--font-serif)' }}>{value}</span>
                <span style={{
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    color: isPositive ? '#4ade80' : '#f87171',
                    marginBottom: '6px'
                }}>
                    {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                </span>
            </div>
        </div>
    );
};

export default StatCard;
