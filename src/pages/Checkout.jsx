import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/helpers';
import { FiCheckCircle } from 'react-icons/fi';
import './Checkout.css';

const checkoutSchema = yup.object().shape({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Shipping address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().required('ZIP Code is required'),
  cardNumber: yup.string().matches(/^[0-9]{16}$/, 'Card number must be 16 digits').required('Card number is required'),
  expiry: yup.string().matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'Format MM/YY').required('Expiry date is required'),
  cvv: yup.string().matches(/^[0-9]{3,4}$/, 'CVV must be 3 or 4 digits').required('CVV is required'),
});

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(checkoutSchema)
  });

  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + tax;

  const onSubmit = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsSuccess(true);
        clearCart();
        toast.success('Order placed successfully!');
        resolve();
      }, 1500);
    });
  };

  if (isSuccess) {
    return (
      <div className="container animate-fade-in order-success">
        <FiCheckCircle className="success-icon" />
        <h1 className="heading-lg m-0">Order Placed!</h1>
        <p className="text-subtle mt-4">Thank you for your purchase. Your order is being processed.</p>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/products')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{paddingTop: '4rem', textAlign: 'center'}}>
        <h2 className="heading-md">Your cart is empty.</h2>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/products')}>Go to Shop</button>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in checkout-page">
      <h1 className="heading-xl mb-4">Checkout</h1>
      
      <div className="checkout-layout">
        <div className="checkout-form-section glass-panel">
          <h2 className="heading-md">Shipping & Billing Information</h2>
          <form className="checkout-form" onSubmit={handleSubmit(onSubmit)}>
            
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input {...register('fullName')} className={errors.fullName ? 'input-error' : ''} placeholder="John Doe" />
                {errors.fullName && <span className="error-text">{errors.fullName.message}</span>}
              </div>
              
              <div className="form-group">
                <label>Email Address</label>
                <input {...register('email')} className={errors.email ? 'input-error' : ''} placeholder="john@example.com" />
                {errors.email && <span className="error-text">{errors.email.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Shipping Address</label>
              <input {...register('address')} className={errors.address ? 'input-error' : ''} placeholder="123 Main St" />
              {errors.address && <span className="error-text">{errors.address.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input {...register('city')} className={errors.city ? 'input-error' : ''} placeholder="New York" />
                {errors.city && <span className="error-text">{errors.city.message}</span>}
              </div>
              <div className="form-group">
                <label>ZIP Code</label>
                <input {...register('zipCode')} className={errors.zipCode ? 'input-error' : ''} placeholder="10001" />
                {errors.zipCode && <span className="error-text">{errors.zipCode.message}</span>}
              </div>
            </div>

            <h3 className="heading-md mt-4" style={{borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem'}}>Payment Details</h3>
            
            <div className="form-group">
              <label>Card Number</label>
              <input {...register('cardNumber')} className={errors.cardNumber ? 'input-error' : ''} placeholder="0000 0000 0000 0000" />
              {errors.cardNumber && <span className="error-text">{errors.cardNumber.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input {...register('expiry')} className={errors.expiry ? 'input-error' : ''} placeholder="MM/YY" />
                {errors.expiry && <span className="error-text">{errors.expiry.message}</span>}
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input {...register('cvv')} className={errors.cvv ? 'input-error' : ''} placeholder="123" />
                {errors.cvv && <span className="error-text">{errors.cvv.message}</span>}
              </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : `Pay ${formatCurrency(finalTotal)}`}
            </button>
          </form>
        </div>

        <div className="checkout-summary-section glass-panel">
          <h3 className="heading-md">Order Summary</h3>
          <div className="summary-items-list border-bottom">
            {cartItems.map((item) => (
              <div key={item.id} className="summary-item-micro">
                <img src={item.image} alt={item.title} className="micro-img" />
                <div className="micro-details">
                  <span className="micro-title">{item.title}</span>
                  <span className="micro-qty">Qty: {item.quantity}</span>
                </div>
                <div className="micro-price">{formatCurrency(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>
          
          <div className="summary-totals">
            <div className="summary-row text-subtle">
              <span>Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="summary-row text-subtle">
              <span>Tax</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(finalTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
