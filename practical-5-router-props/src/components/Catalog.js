import React from 'react';
import ProductCard from './ProductCard';

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop' },
  { id: 2, name: 'Smartphone', price: 699, description: 'Latest flagship phone' },
];

export default function Catalog() {
  // TODO: Render heading and map PRODUCTS to <ProductCard />
  return <div><h2>Product Catalog</h2></div>;
}
