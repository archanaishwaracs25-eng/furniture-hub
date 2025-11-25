import React from 'react';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Products from './Products';
import { Routes, Route } from 'react-router-dom';

function BuyerDashboard() {
  return (
    <div>

      <Routes>
  <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />

        {/* fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default BuyerDashboard;
