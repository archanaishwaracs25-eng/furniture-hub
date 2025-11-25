import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SellerDashboard.css';

// Seller Dashboard - product management for sellers
function SellerDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [products] = useState([
    {
      id: 1,
      name: 'Modern Grey Sofa',
      price: '₹24,999',
      category: 'Sofa',
      description: 'A sleek grey sofa perfect for modern living rooms.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      stock: 5
    },
    {
      id: 2,
      name: 'White Dining Table',
      price: '₹17,999',
      category: 'Table',
      description: 'Minimalist white dining table with wooden legs.',
      image: 'https://cdn.pixabay.com/photo/2016/11/18/13/47/dining-room-1835927_1280.jpg',
      stock: 8
    },
    {
      id: 3,
      name: 'Black Leather Chair',
      price: '₹8,999',
      category: 'Chair',
      description: 'Comfortable black leather chair for office or home.',
      image: 'https://cdn.pixabay.com/photo/2017/03/28/12/11/chair-2181947_1280.jpg',
      stock: 12
    }
  ]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
    window.dispatchEvent(new Event('authStateChange'));
    navigate('/auth');
  };

  return (
    <div className="seller-dashboard-container">
      {/* Sidebar */}
      <aside className={`seller-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>Furniture Hub</h2>
          <button 
            className="toggle-btn" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
        </div>
        <nav className="sidebar-nav">
          <button className="nav-item active">📊 Dashboard</button>
          <button className="nav-item">📦 My Products</button>
          <button className="nav-item">📋 Orders</button>
          <button className="nav-item">⭐ Reviews</button>
          <button className="nav-item">⚙️ Settings</button>
        </nav>
        <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
      </aside>

      {/* Main Content */}
      <main className="seller-main">
        <header className="seller-header">
          <div>
            <h1>Seller Dashboard</h1>
            <p>Manage your products and track sales</p>
          </div>
          <div className="seller-stats">
            <div className="stat-card">
              <span className="stat-label">Total Products</span>
              <span className="stat-value">{products.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Orders</span>
              <span className="stat-value">24</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Revenue</span>
              <span className="stat-value">₹2.5L</span>
            </div>
          </div>
        </header>

        <section className="seller-products">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2>Your Products</h2>
            <button style={{ padding: '8px 16px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
              + Add Product
            </button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {products.map(p => (
              <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <img src={p.image} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                <div style={{ padding: 12 }}>
                  <h3 style={{ margin: '4px 0', fontSize: 16, fontWeight: 600 }}>{p.name}</h3>
                  <div style={{ color: '#0b5', fontWeight: 600, marginBottom: 4 }}>{p.price}</div>
                  <div style={{ color: '#666', fontSize: 12, marginBottom: 8 }}>Stock: {p.stock} units</div>
                  <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 13 }}>{p.description}</p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button style={{ flex: 1, padding: '6px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}>Edit</button>
                    <button style={{ flex: 1, padding: '6px', background: '#f5f5f5', border: '1px solid #ddd', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default SellerDashboard;
