import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Users, TrendingUp } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';

const data = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
];

const DashboardHome = () => {
    return (
        <div>
            <h1 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.5rem' }}>Overview</h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'var(--spacing-md)',
                marginBottom: 'var(--spacing-lg)'
            }}>
                <StatCard title="Total Revenue" value="$45,231" change="+20.1%" isPositive={true} icon={DollarSign} />
                <StatCard title="Total Orders" value="356" change="+12.5%" isPositive={true} icon={ShoppingBag} />
                <StatCard title="New Customers" value="+2,345" change="+8.2%" isPositive={true} icon={Users} />
                <StatCard title="Conversion Rate" value="3.2%" change="-1.1%" isPositive={false} icon={TrendingUp} />
            </div>

            <div style={{
                backgroundColor: 'var(--color-bg-primary)',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                height: '400px'
            }}>
                <h3 style={{ marginBottom: '1rem' }}>Weekly Sales Revenue</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="name" stroke="#888" />
                        <YAxis stroke="#888" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Bar dataKey="sales" fill="var(--color-accent)" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default DashboardHome;
