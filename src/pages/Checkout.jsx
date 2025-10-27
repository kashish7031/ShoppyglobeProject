import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', address: ''
  });

  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState('');

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPlacing(true);
    setTimeout(() => {
      dispatch(clearCart());
      setMessage('Order placed');
      setPlacing(false);
      // redirect to home after short delay
      setTimeout(() => navigate('/'), 1500);
    }, 1000); // simulate server
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}
      <form onSubmit={handlePlaceOrder}>
        <input required placeholder="Name" value={form.name}
          onChange={(e)=> setForm({...form, name: e.target.value})} />
        <input required type="email" placeholder="Email" value={form.email}
          onChange={(e)=> setForm({...form, email: e.target.value})} />
        <textarea required placeholder="Address" value={form.address}
          onChange={(e)=> setForm({...form, address: e.target.value})} />
        <div className="order-summary">
          <h3>Order summary</h3>
          {items.map(it => (
            <div key={it.product.id}>{it.product.title} x {it.quantity}</div>
          ))}
          <p>Total: ₹{total}</p>
        </div>
        <button type="submit" disabled={placing || items.length===0}>
          {placing ? 'Placing order...' : 'Place Order'}
        </button>
      </form>

      {message && <div className="success">{message}</div>}
    </div>
  );
}
