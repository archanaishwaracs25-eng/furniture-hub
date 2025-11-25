import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Grid, Eye, Search, Filter } from 'react-feather';
import AddProductForm from '../components/AddProductForm';
import { amanProducts } from '../data/productData';

// SellerAccount: load seller by id from localStorage if available, otherwise fall back to amanProducts
const SellerAccount = () => {
  const { sellerId } = useParams();
  // Try to load sellers from localStorage
  const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
  const storedSellers = stored ? JSON.parse(stored) : [];
  // Find seller by id (sellerId from route is string)
  const currentSeller = storedSellers.find(s => String(s.id) === String(sellerId));
  // Use products and sellerName from stored seller if found, otherwise fall back to amanProducts
  const initialProducts = currentSeller ? (currentSeller.products || []) : amanProducts;
  const initialSellerName = currentSeller ? (currentSeller.sellerName || `Seller ${sellerId}`) : "Aman";

  // We'll use the initialProducts and initialSellerName in component state below

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Local state for products so UI updates immediately when adding/editing/deleting
  const [productsState, setProductsState] = useState(initialProducts || []);
  const [sellerNameState, setSellerNameState] = useState(initialSellerName);

  // Categories for filtering (based on products shown)
  const categories = [...new Set(productsState.map(p => p.category))].sort();

  // Keep productsState in sync if localStorage changes externally (rare)
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
    if (stored) {
      const sellers = JSON.parse(stored);
      const found = sellers.find(s => String(s.id) === String(sellerId));
      if (found && Array.isArray(found.products)) {
        setProductsState(found.products);
        setSellerNameState(found.sellerName || initialSellerName);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sellerId]);
  // Filter and sort products
  const products = useMemo(() => {
    let filtered = [...productsState];
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.material.toLowerCase().includes(query)
      );
    }
    
    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      let valueA = a[sortBy];
      let valueB = b[sortBy];
      
      // Handle numeric values
      if (sortBy === 'price') {
        valueA = parseFloat(valueA);
        valueB = parseFloat(valueB);
      }
      
      if (sortOrder === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
    
    return filtered;
  }, [searchQuery, selectedCategory, sortBy, sortOrder, productsState]);

  // Unified save handler: add new product or update existing one
  const handleSaveProduct = (product) => {
    // If product has an id and exists, update
    if (product.id && productsState.some(p => p.id === product.id)) {
      const updated = productsState.map(p => p.id === product.id ? { ...p, ...product } : p);
      setProductsState(updated);

      // Persist update to localStorage
      try {
        const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
        const sellers = stored ? JSON.parse(stored) : [];
        const idx = sellers.findIndex(s => String(s.id) === String(sellerId));
        if (idx !== -1) {
          sellers[idx].products = updated;
        } else {
          // try to find Aman
          const amanIdx = sellers.findIndex(s => (s.emailId && s.emailId === 'aman@furniturehub.com') || (s.sellerName && s.sellerName.toLowerCase().includes('aman')));
          if (amanIdx !== -1) {
            sellers[amanIdx].products = updated;
          }
        }
        localStorage.setItem('sellers', JSON.stringify(sellers));
      } catch (err) {
        console.error('Failed to persist updated product to localStorage', err);
      }
    } else {
      // New product (no id) -> create id and prepend
      const newProduct = {
        ...product,
        id: sellerId ? `${sellerId}-${Date.now()}` : `aman-${Date.now()}`,
        stats: product.stats || { revenue: '0.00', views: 0 },
        sales: product.sales || 0,
        rating: product.rating || '0.0',
        stock: product.stock || 0
      };

      setProductsState(prev => [newProduct, ...prev]);

      try {
        const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
        const sellers = stored ? JSON.parse(stored) : [];
        const idx = sellers.findIndex(s => String(s.id) === String(sellerId));
        if (idx !== -1) {
          sellers[idx].products = sellers[idx].products || [];
          sellers[idx].products.unshift(newProduct);
        } else {
          const amanIdx = sellers.findIndex(s => (s.emailId && s.emailId === 'aman@furniturehub.com') || (s.sellerName && s.sellerName.toLowerCase().includes('aman')));
          if (amanIdx !== -1) {
            sellers[amanIdx].products = sellers[amanIdx].products || [];
            sellers[amanIdx].products.unshift(newProduct);
          } else {
            const newSellerId = (sellers && sellers.length) ? Math.max(...sellers.map(s=>s.id||0)) + 1 : 1;
            sellers.unshift({ id: newSellerId, sellerName: sellerNameState || 'Seller', products: [newProduct] });
          }
        }
        localStorage.setItem('sellers', JSON.stringify(sellers));
      } catch (err) {
        console.error('Failed to persist product to localStorage', err);
      }
    }

    setShowAddModal(false);
    setEditingProduct(null);
  };

  // Delete handler
  const handleDeleteProduct = (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    const updated = productsState.filter(p => p.id !== productId);
    setProductsState(updated);

    try {
      const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
      const sellers = stored ? JSON.parse(stored) : [];
      const idx = sellers.findIndex(s => String(s.id) === String(sellerId));
      if (idx !== -1) {
        sellers[idx].products = (sellers[idx].products || []).filter(p => p.id !== productId);
      } else {
        const amanIdx = sellers.findIndex(s => (s.emailId && s.emailId === 'aman@furniturehub.com') || (s.sellerName && s.sellerName.toLowerCase().includes('aman')));
        if (amanIdx !== -1) {
          sellers[amanIdx].products = (sellers[amanIdx].products || []).filter(p => p.id !== productId);
        }
      }
      localStorage.setItem('sellers', JSON.stringify(sellers));
    } catch (err) {
      console.error('Failed to persist deletion to localStorage', err);
    }
  };

  // Handler to add a new product for this seller and persist to localStorage
  const handleAddProduct = (product) => {
    const newProduct = {
      ...product,
      id: sellerId ? `${sellerId}-${Date.now()}` : `aman-${Date.now()}`,
      stats: product.stats || { revenue: '0.00', views: 0 },
      sales: product.sales || 0,
      rating: product.rating || '0.0',
      stock: product.stock || 0
    };

    // Update local state for immediate UI response
    setProductsState(prev => [newProduct, ...prev]);

    // Persist to localStorage sellers array
    try {
      const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
      const sellers = stored ? JSON.parse(stored) : [];
      const idx = sellers.findIndex(s => String(s.id) === String(sellerId));
      if (idx !== -1) {
        sellers[idx].products = sellers[idx].products || [];
        sellers[idx].products.unshift(newProduct);
      } else {
        // If seller not found, try to find Aman by email or name
        const amanIdx = sellers.findIndex(s => (s.emailId && s.emailId === 'aman@furniturehub.com') || (s.sellerName && s.sellerName.toLowerCase().includes('aman')));
        if (amanIdx !== -1) {
          sellers[amanIdx].products = sellers[amanIdx].products || [];
          sellers[amanIdx].products.unshift(newProduct);
        } else {
          // Add a new seller entry with this product
          const newSellerId = (sellers && sellers.length) ? Math.max(...sellers.map(s=>s.id||0)) + 1 : 1;
          sellers.unshift({ id: newSellerId, sellerName: sellerNameState || 'Seller', products: [newProduct] });
        }
      }
      localStorage.setItem('sellers', JSON.stringify(sellers));
    } catch (err) {
      console.error('Failed to persist product to localStorage', err);
    }

    setShowAddModal(false);
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{sellerNameState}'s Products</h1>
          <div className="flex gap-4">
            <select 
              className="border p-2 rounded"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="sales">Sort by Sales</option>
              <option value="rating">Sort by Rating</option>
              <option value="stock">Sort by Stock</option>
            </select>
            <button 
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded"
              onClick={() => setSortOrder(order => order === 'asc' ? 'desc' : 'asc')}
            >
              <Grid size={20} />
              {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
            </button>
            <button
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded"
              onClick={() => setShowAddModal(true)}
            >
              + Add Product
            </button>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search bar */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border rounded"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          </div>
          
          {/* Category filter */}
          <select
            className="border p-2 rounded md:w-48"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        {/* Results count */}
        <div className="text-gray-600">
          Showing {products.length} products
          {selectedCategory && ` in ${selectedCategory}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover hover:opacity-90 transition-opacity duration-300"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2 truncate" title={product.name}>{product.name}</h3>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2" title={product.description}>
                {product.description}
              </p>
              <div className="flex justify-between items-center mb-2">
                <span className="text-primary font-bold">${product.price}</span>
                <span className="text-gray-600 text-sm">Revenue: ${product.stats?.revenue ?? '0.00'}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span>{product.rating}</span>
                </div>
                <div className="text-gray-600 text-right">
                  Sales: {product.sales}
                </div>
                <div className="text-gray-600">
                  Stock: {product.stock}
                </div>
                <div className="text-gray-600 text-right">
                  Views: {product.stats?.views ?? 0}
                </div>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                <span>{product.material}</span>
                <span>{product.category}</span>
              </div>
              <Link
                to={`/product/${product.id}`}
                className="mt-2 flex items-center justify-center gap-2 bg-primary text-white p-2 rounded w-full hover:bg-opacity-90 transition-colors duration-300"
              >
                <Eye size={16} />
                View Details
              </Link>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => { setEditingProduct(product); setShowAddModal(true); }}
                  className="flex-1 px-3 py-2 border rounded text-sm bg-yellow-100 hover:bg-yellow-200"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteProduct(product.id)}
                  className="flex-1 px-3 py-2 border rounded text-sm bg-red-100 hover:bg-red-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">{editingProduct ? `Edit Product for ${sellerNameState}` : `Add New Product for ${sellerNameState}`}</h2>
            <AddProductForm initial={editingProduct} onCancel={() => { setShowAddModal(false); setEditingProduct(null); }} onAdd={handleSaveProduct} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerAccount;