import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems } from '../features/cart/cartSlice';
import { setSearchTerm } from '../features/search/searchSlice';

export default function Header() {
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const count = cartItems.reduce((s, it) => s + it.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <Link to="/"><h1>ShoppyGlobe</h1></Link>
        <input
          placeholder="Search products..."
          onChange={(e) => {
            dispatch(setSearchTerm(e.target.value));
            // optional: navigate to home to show filtered results
            navigate('/');
          }}
        />
        <nav>
          <Link to="/cart">Cart ({count})</Link>
        </nav>
      </div>
    </header>
  );
}

