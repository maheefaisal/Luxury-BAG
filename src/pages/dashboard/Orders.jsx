import React from 'react';
import { orders } from '../../data/orders';
import { Search, Filter, Eye } from 'lucide-react';

const Orders = () => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return '#4ade80';
            case 'Shipped': return '#60a5fa';
            case 'Processing': return '#facc15';
            case 'Cancelled': return '#f87171';
            default: return '#9ca3af';
        }
    };

    return (
        <div>
            <h1 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.5rem' }}>Order Management</h1>

            <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: 'var(--spacing-md)',
                backgroundColor: 'var(--color-bg-primary)',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)'
            }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search orders..."
                        style={{
                            width: '100%',
                            padding: '0.5rem 1rem 0.5rem 2.5rem',
                            backgroundColor: 'var(--color-bg-secondary)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--color-text-primary)'
                        }}
                    />
                </div>
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--color-text-secondary)'
                }}>
                    <Filter size={16} /> Filter
                </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                            <th style={{ padding: '1rem' }}>Order ID</th>
                            <th style={{ padding: '1rem' }}>Customer</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Items</th>
                            <th style={{ padding: '1rem' }}>Total</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id} style={{ borderBottom: '1px solid #333' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>{order.id}</td>
                                <td style={{ padding: '1rem' }}>{order.customer}</td>
                                <td style={{ padding: '1rem', color: 'var(--color-text-secondary)' }}>{order.date}</td>
                                <td style={{ padding: '1rem' }}>{order.items}</td>
                                <td style={{ padding: '1rem' }}>${order.total.toLocaleString()}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.8rem',
                                        backgroundColor: `${getStatusColor(order.status)}20`,
                                        color: getStatusColor(order.status)
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button style={{ color: 'var(--color-text-secondary)' }}><Eye size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
