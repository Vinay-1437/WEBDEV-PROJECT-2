import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/products/ProductGrid';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="container animate-fade-in empty-wishlist-state">
        <FiHeart className="empty-icon-wishlist" />
        <h2 className="heading-lg">Your Wishlist is Empty</h2>
        <p className="text-subtle mb-4">You haven't added any products to your wishlist.</p>
        <Link to="/products" className="btn btn-primary mt-4">
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in wishlist-page">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="heading-xl">My Wishlist</h1>
        <p className="text-subtle">You have {wishlistItems.length} saved {wishlistItems.length === 1 ? 'item' : 'items'}.</p>
      </div>
      
      <div className="wishlist-grid-wrapper">
        <ProductGrid products={wishlistItems} isLoading={false} />
      </div>
    </div>
  );
};

export default Wishlist;
