import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiArrowLeft, FiTruck, FiShield } from 'react-icons/fi';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatCurrency, generateStarRating } from '../utils/helpers';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await api.getProductById(id);
        if (!data) throw new Error("Product not found");
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch product details.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) return <div className="loader-container"><div className="spinner" /></div>;
  if (error || !product) return (
    <div className="container" style={{paddingTop: '4rem', textAlign: 'center'}}>
      <h2 className="heading-md text-danger">Oops!</h2>
      <p>{error}</p>
      <button className="btn btn-secondary mt-4" onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );

  const isWished = isInWishlist(product.id);
  const stars = generateStarRating(product.rating?.rate || 0);

  return (
    <div className="container animate-fade-in product-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft /> Back
      </button>

      <div className="details-layout">
        
        <div className="details-image-section glass-panel">
          <img src={product.image} alt={product.title} className="main-image" />
          <button 
            className={`wishlist-fab ${isWished ? 'active' : ''}`}
            onClick={() => toggleWishlist(product)}
            title="Toggle Wishlist"
          >
            <FiHeart className={isWished ? 'fill-current' : ''} />
          </button>
        </div>

        <div className="details-info-section">
          <span className="category-badge">{product.category}</span>
          <h1 className="heading-lg" style={{margin: '0.5rem 0'}}>{product.title}</h1>
          
          <div className="rating-row">
            <div className="stars">
              {stars.map((star, i) => (
                star === 1 ? <FaStar key={i} className="star-icon" /> :
                star === 0.5 ? <FaStarHalfAlt key={i} className="star-icon" /> :
                <FaRegStar key={i} className="star-icon dim" />
              ))}
            </div>
            <span className="rating-count">({product.rating?.count} reviews)</span>
          </div>

          <div className="price-tag">{formatCurrency(product.price)}</div>

          <p className="description-text">{product.description}</p>

          <div className="action-row">
            <div className="quantity-selector">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="qty-btn"
              >-</button>
              <span className="qty-value">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="qty-btn"
              >+</button>
            </div>
            
            <button 
              className="btn btn-primary add-to-cart-large"
              onClick={() => addToCart(product, quantity)}
            >
              <FiShoppingCart /> Add to Cart
            </button>
          </div>

          <div className="trust-badges">
            <div className="trust-badge">
              <FiTruck className="trust-icon" />
              <span>Free Shipping Over $50</span>
            </div>
            <div className="trust-badge">
              <FiShield className="trust-icon" />
              <span>1 Year Warranty included</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
