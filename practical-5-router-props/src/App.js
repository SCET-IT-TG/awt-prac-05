import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Catalog from './components/Catalog';
import ProductDetail from './components/ProductDetail';

export default function App() {
  // Note: Wrap routes neatly or support MemoryRouter during tests
  return (
    <div>
      <h1>Product Catalog</h1>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}
