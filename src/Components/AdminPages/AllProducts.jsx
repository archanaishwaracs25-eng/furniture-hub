import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { amanProducts } from '../data/productData';

const AllProducts = () => {
  // Load sellers from localStorage
  const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
  const sellers = stored ? JSON.parse(stored) : [];

  // Flatten products across sellers. If no sellers, fall back to Aman's products
  const products = useMemo(() => {
    if (sellers && sellers.length > 0) {
      const list = [];
      sellers.forEach(seller => {
        (seller.products || []).forEach(prod => {
          list.push({ ...prod, sellerId: seller.id, sellerName: seller.sellerName || seller.seller || 'Seller' });
        });
      });
      return list;
    }
    // fallback
    return amanProducts.map(p => ({ ...p, sellerId: 'aman', sellerName: 'Aman' }));
  }, [sellers]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">All Products</h1>
        <p className="text-sm text-gray-600">Showing {products.length} products from {new Set(products.map(p => p.sellerName)).size} sellers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id + '-' + (product.sellerId || '')} className="bg-white rounded shadow-sm overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-44 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg truncate" title={product.name}>{product.name}</h3>
              <p className="text-sm text-gray-600">{product.category || product.material}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-primary font-bold">${product.price}</span>
                <Link to={`/seller/${product.sellerId}`} className="text-sm text-blue-600">{product.sellerName}</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
