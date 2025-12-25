import React, { useState } from 'react';
import ProductCard from '../../components/website/ProductCard';
import { products } from '../../data/products';
import './Shop.css';

const Shop = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="shop-page container">
            <div className="shop-header">
                <h1 className="shop-title">The Collection</h1>
                <p className="shop-subtitle">Discover our exclusive range of handcrafted leather goods, designed for the modern connoisseur.</p>
            </div>

            <div className="filters">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="products-grid">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Shop;
