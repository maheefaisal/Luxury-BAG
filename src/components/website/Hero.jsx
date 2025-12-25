import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import heroBg from '../../assets/hero-bg.png';

const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-bg">
                <img src={heroBg} alt="Luxury Leather Handbag" />
            </div>
            <div className="hero-content">
                <h1 className="hero-title">Timeless Elegance</h1>
                <p className="hero-subtitle">CRAFTED FOR THE DISTINGUISHED FEW</p>
                <Link to="/shop" className="cta-button">
                    Explore Collection
                </Link>
            </div>
        </div>
    );
};

export default Hero;
