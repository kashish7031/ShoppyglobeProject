import React from 'react';
import useProducts from '../hooks/useProducts';
import ProductItem from './ProductItem';
import { useSelector } from 'react-redux';

export default function ProductList() {
  const { products, loading, error } = useProducts();
  const searchTerm = useSelector((state) => state.search.term.toLowerCase());

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(searchTerm) ||
    p.description.toLowerCase().includes(searchTerm)
  );

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="product-grid">
      {filtered.map(product => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}

