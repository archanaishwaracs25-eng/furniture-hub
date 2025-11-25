import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
    window.dispatchEvent(new Event('authStateChange'));
    navigate('/auth');
  };

  const stats = [
    { label: 'Total Users', value: '245', color: '#667eea' },
    { label: 'Total Products', value: '1,234', color: '#764ba2' },
    { label: 'Total Sellers', value: '42', color: '#f093fb' },
    { label: 'Revenue', value: '₹50L', color: '#4facfe' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? '250px' : '70px',
        background: '#111827',
        color: '#fff',
        transition: 'width 0.3s',
        padding: '16px 0',
        position: 'fixed',
        height: '100vh',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {sidebarOpen && <h2 style={{ margin: 0, fontSize: 18 }}>Admin</h2>}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 20 }}
          >
            ☰
          </button>
        </div>

        <nav style={{ paddingTop: 16 }}>
          {[
            { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
            { id: 'users', label: '👥 Users', icon: '👥' },
            { id: 'sellers', label: '🏪 Sellers', icon: '🏪' },
            { id: 'products', label: '📦 Products', icon: '📦' },
            { id: 'orders', label: '📋 Orders', icon: '📋' },
            { id: 'reports', label: '📈 Reports', icon: '📈' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: activePage === item.id ? '#667eea' : 'transparent',
                border: 'none',
                color: '#fff',
                textAlign: sidebarOpen ? 'left' : 'center',
                cursor: 'pointer',
                transition: 'background 0.2s',
                fontSize: sidebarOpen ? 14 : 12,
                whiteSpace: 'nowrap'
              }}
            >
              {sidebarOpen ? item.label : item.icon}
            </button>
          ))}
        </nav>

        <div style={{ position: 'absolute', bottom: 16, left: 0, right: 0, padding: '0 8px' }}>
          <button 
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: '#e74c3c',
              border: 'none',
              color: '#fff',
              borderRadius: 6,
              cursor: 'pointer',
              fontSize: 14
            }}
          >
            {sidebarOpen ? '🚪 Logout' : '🚪'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{
        marginLeft: sidebarOpen ? '250px' : '70px',
        padding: '24px',
        flex: 1,
        transition: 'margin-left 0.3s',
        overflow: 'auto'
      }}>
        {/* Dashboard Page */}
        {activePage === 'dashboard' && (
          <>
            <h1>Admin Dashboard</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>System overview and key metrics</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
              {stats.map((stat, idx) => (
                <div key={idx} style={{
                  background: '#fff',
                  padding: 20,
                  borderRadius: 8,
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  borderLeft: `4px solid ${stat.color}`
                }}>
                  <div style={{ color: '#666', fontSize: 12, marginBottom: 8 }}>{stat.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2>Recent Activity</h2>
              <p style={{ color: '#666' }}>No recent activity yet.</p>
            </div>
          </>
        )}

        {/* Users Page */}
        {activePage === 'users' && (
          <>
            <h1>Manage Users</h1>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #ddd' }}>
                    <th style={{ padding: 12, textAlign: 'left' }}>User ID</th>
                    <th style={{ padding: 12, textAlign: 'left' }}>Email</th>
                    <th style={{ padding: 12, textAlign: 'left' }}>Type</th>
                    <th style={{ padding: 12, textAlign: 'left' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: 12 }}>U001</td>
                    <td style={{ padding: 12 }}>user@example.com</td>
                    <td style={{ padding: 12 }}>Buyer</td>
                    <td style={{ padding: 12 }}>Active</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Sellers Page */}
        {activePage === 'sellers' && (
          <>
            <h1>Manage Sellers</h1>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <p>Seller management interface. You can add/edit/delete sellers here.</p>
              <button style={{ marginTop: 12, padding: '10px 20px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                + Add Seller
              </button>
            </div>
          </>
        )}

        {/* Products Page */}
        {activePage === 'products' && (
          <>
            <h1>All Products</h1>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <p>Product management interface. View all products in the system here.</p>
              <button style={{ marginTop: 12, padding: '10px 20px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
                View All Products
              </button>
            </div>
          </>
        )}

        {/* Orders Page */}
        {activePage === 'orders' && (
          <>
            <h1>Orders</h1>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <p>Order tracking and management.</p>
            </div>
          </>
        )}

        {/* Reports Page */}
        {activePage === 'reports' && (
          <>
            <h1>Reports</h1>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <p>Analytics and reporting dashboard.</p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
