import React from 'react';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/helpers';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item glass-panel">
      <div className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </div>
      
      <div className="cart-item-details">
        <h4 className="cart-item-title">{item.title}</h4>
        <div className="cart-item-price">{formatCurrency(item.price)}</div>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button 
            className="qty-btn" 
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            <FiMinus />
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button 
            className="qty-btn" 
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <FiPlus />
          </button>
        </div>
        
        <div className="cart-item-total">
          {formatCurrency(item.price * item.quantity)}
        </div>
        
        <button 
          className="remove-btn btn-icon" 
          onClick={() => removeFromCart(item.id)}
          aria-label="Remove item"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
