import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementQty, decrementQty, removeFromCart } from '../features/cart/cartSlice';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { product, quantity } = item;

  return (
    <div className="cart-item">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <div>
        <h4>{product.title}</h4>
        <p>₹{product.price}</p>
        <div>
          <button onClick={() => dispatch(decrementQty(product.id))} disabled={quantity <= 1}>-</button>
          <span>{quantity}</span>
          <button onClick={() => dispatch(incrementQty(product.id))}>+</button>
        </div>
        <button onClick={() => dispatch(removeFromCart(product.id))}>Remove</button>
      </div>
    </div>
  );
}
