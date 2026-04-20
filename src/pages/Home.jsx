import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setProducts(data.slice(0, 4));
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="heading-xl gradient-text">Elevate Your Everyday</h1>
            <p className="text-subtle">
              Discover a curated collection of premium products designed for modern living.
              Experience seamless shopping with our intuitive platform.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                Shop Now <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section container">
        <h2 className="heading-lg">Trending Now</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="glass-panel product-card">
              <Link to={`/products/${product.id}`}>
                <img
                  src={product.image || "https://via.placeholder.com/150"}
                  alt={product.title}
                  className="product-image"
                />
                <h4 className="product-title">{product.title}</h4>
                <p className="product-price">${product.price}</p>
              </Link>
            </div>
          ))}
        </div>
        <Link to="/products" className="btn btn-secondary explore-btn">
          Explore All Products
        </Link>
      </section>
    </div>
  );
};

export default Home;