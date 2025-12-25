import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} `}>
            <div className="container navbar-container">
                <button className="icon-btn" style={{ display: 'none' }}>
                    {/* Mobile Menu Placeholder */}
                    <Menu size={24} />
                </button>

                <Link to="/" className="navbar-logo">LUXURIA</Link>

                <div className="navbar-links">
                    <Link to="/shop" className="nav-link">Collections</Link>
                    <Link to="/new-arrivals" className="nav-link">New Arrivals</Link>
                    <Link to="/about" className="nav-link">Our Story</Link>
                </div>

                <div className="navbar-actions">
                    <button className="icon-btn"><Search size={20} /></button>
                    <button className="icon-btn"><User size={20} /></button>
                    <Link to="/cart" className="icon-btn">
                        <ShoppingBag size={20} />
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
