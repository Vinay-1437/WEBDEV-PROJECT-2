import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import { formatCurrency } from '../utils/helpers';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container animate-fade-in empty-cart-state">
        <FiShoppingBag className="empty-icon" />
        <h2 className="heading-lg">Your cart is empty</h2>
        <p className="text-subtle mb-4">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="btn btn-primary mt-4">
          Start Shopping
        </Link>
      </div>
    );
  }

  const tax = cartTotal * 0.08; // 8% dummy tax
  const finalTotal = cartTotal + tax;

  return (
    <div className="container animate-fade-in cart-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="heading-xl m-0">Shopping Cart</h1>
          <p className="text-subtle">{cartItems.length} items in your bag</p>
        </div>
        <button className="btn btn-secondary text-danger" onClick={clearCart}>
          <FiTrash2 /> Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-section">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="cart-summary-section glass-panel">
          <h3 className="heading-md" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            Order Summary
          </h3>
          
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
          
          <div className="summary-row">
            <span>Estimated Tax (8%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          
          <div className="summary-row">
            <span>Shipping</span>
            <span className="text-success">Free</span>
          </div>
          
          <div className="summary-total-row">
            <span>Total</span>
            <span className="total-amount">{formatCurrency(finalTotal)}</span>
          </div>

          <button 
            className="btn btn-primary checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout <FiArrowRight />
          </button>
          
          <div className="secure-checkout-msg">
            <FiShoppingBag /> Secure Checkout
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
