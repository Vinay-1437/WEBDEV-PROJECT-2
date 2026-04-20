import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatCurrency, generateStarRating } from '../../utils/helpers';
import './ProductCard.css';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isWished = isInWishlist(product.id);
  const stars = generateStarRating(product.rating?.rate || 0);

  return (
    <motion.div 
      className="product-card glass-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <div className="product-image-container">
        <button 
          className={`wishlist-btn ${isWished ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          aria-label="Toggle wishlist"
        >
          <FiHeart className={isWished ? 'fill-current' : ''} />
        </button>
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} loading="lazy" />
        </Link>
      </div>

      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-title" title={product.title}>{product.title}</h3>
        </Link>
        
        <div className="product-rating">
          <div className="stars">
            {stars.map((star, i) => {
              if (star === 1) return <FaStar key={i} className="star-icon" />;
              if (star === 0.5) return <FaStarHalfAlt key={i} className="star-icon" />;
              return <FaRegStar key={i} className="star-icon dim" />;
            })}
          </div>
          <span className="rating-count">({product.rating?.count || 0})</span>
        </div>

        <div className="product-footer">
          <span className="product-price">{formatCurrency(product.price)}</span>
          <button 
            className="btn-icon add-cart-btn"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            aria-label="Add to cart"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
