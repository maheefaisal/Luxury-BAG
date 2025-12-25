import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Settings, LogOut } from 'lucide-react';
import './DashboardLayout.css';

const DashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <Link to="/dashboard" className="sidebar-logo">LUXURIA ADMIN</Link>

                <nav className="sidebar-nav">
                    <NavLink to="/dashboard" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </NavLink>
                    <NavLink to="/dashboard/inventory" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                        <Package size={20} />
                        <span>Inventory</span>
                    </NavLink>
                    <NavLink to="/dashboard/orders" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                        <ShoppingCart size={20} />
                        <span>Orders</span>
                    </NavLink>
                    <NavLink to="/dashboard/settings" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                        <Settings size={20} />
                        <span>Settings</span>
                    </NavLink>
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <NavLink to="/" className="sidebar-link">
                        <LogOut size={20} />
                        <span>Back to Store</span>
                    </NavLink>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <h2>Dashboard</h2>
                    <div>Admin User</div>
                </header>
                <div className="dashboard-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
