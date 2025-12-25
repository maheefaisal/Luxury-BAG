import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
    return (
        <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Your Cart</h1>
            <p style={{ marginBottom: '2rem', color: 'var(--color-text-secondary)' }}>Your shopping bag is currently empty.</p>
            <Link to="/shop" style={{
                display: 'inline-block',
                padding: '1rem 2rem',
                backgroundColor: 'var(--color-accent)',
                color: 'black',
                fontWeight: '600',
                borderRadius: 'var(--radius-sm)'
            }}>
                Continue Shopping
            </Link>
        </div>
    );
};

export default Cart;
