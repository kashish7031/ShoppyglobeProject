import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import CartItem from './CartItem';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <div>
          <p>Cart empty</p>
          <Link to="/">Go shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map(it => <CartItem key={it.product.id} item={it} />)}
          </div>
          <div className="summary">
            <p>Total: ₹{total}</p>
            <button onClick={() => navigate('/checkout')}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
