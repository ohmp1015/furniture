// Hero.jsx
import React, { useEffect } from 'react';
import './Hero.css';
import img from '../../assets/home_img.jpg';

const Hero = () => {
  useEffect(() => {
    // Parallax effect on mouse move
    const handleMouseMove = (e) => {
      const heroContent = document.querySelector('.hero-content');
      const circles = document.querySelectorAll('.decorative-circle');

      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;

      const moveX = (mouseX - 0.5) * 20;
      const moveY = (mouseY - 0.5) * 20;

      if (heroContent) {
        heroContent.style.transform = `translateY(-50%) translate(${moveX}px, ${moveY}px)`;
      }

      circles.forEach((circle, index) => {
        const speed = (index + 1) * 10;
        circle.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="hero">
      <div className="hero-container">
        <img className="hero-img" src={img} alt="Modern Furniture" />
        <div className="hero-overlay"></div>

        <div className="decorative-circle circle-1"></div>
        <div className="decorative-circle circle-2"></div>

        <div className="hero-content">
          <div className="hero-badge">✦ PREMIUM COLLECTION</div>
          <h1>Discover Elegance and Comfort in Every Piece</h1>
          <p>
            Welcome to FurniCraft, where craftsmanship meets style. Our collection features exquisite
            furniture designed to transform your living spaces into a haven of comfort and sophistication.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">View Products</button>
            <button className="btn-secondary">Explore More</button>
          </div>
        </div>

        {/* <div className="hero-features">
          <div className="feature-item">
            <div className="feature-icon">🚚</div>
            <div className="feature-text">
              <h3>Free Delivery</h3>
              <p>On orders over $500</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">⭐</div>
            <div className="feature-text">
              <h3>Quality Assured</h3>
              <p>Premium materials</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔄</div>
            <div className="feature-text">
              <h3>Easy Returns</h3>
              <p>30-day guarantee</p>
            </div>
          </div>
        </div> */}

        <div className="scroll-indicator">
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default Hero;