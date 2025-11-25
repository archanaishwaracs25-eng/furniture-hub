import './App.css';
import logo from './image.png';
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Products from "./Components/Products";
import Auth from "./Components/Auth";
import BuyerDashboard from './Components/BuyerDashboard';
import SellerDashboard from './Components/SellerDashboard';
import AdminDashboard from './Components/AdminDashboard';
import Navbar from './Components/Navbar';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('authToken'));
  const location = useLocation();

  // Re-check login status whenever location changes (route change) or when auth event fires
  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem('authToken'));
    };

    // Check on route change
    setIsLoggedIn(!!localStorage.getItem('authToken'));

    // Listen for storage events
    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom event from Auth.js or Profile.js
    window.addEventListener('authStateChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authStateChange', handleStorageChange);
    };
  }, [location]);

  return (
    <div className="App">
      {/* Show Navbar only when logged in AND not on /auth page */}
      {isLoggedIn && location.pathname !== '/auth' && <Navbar />}
      <Routes>
        <Route path="/auth" element={<Auth/>} />
        <Route path="/" element={<Navigate to="/auth" />} />
        {/* role dashboards */}
        <Route path="/buyer-dashboard/*" element={<BuyerDashboard/>} />
        <Route path="/seller-dashboard" element={<SellerDashboard/>} />
        <Route path="/admin-dashboard" element={<AdminDashboard/>} />
        <Route path="/home" element={<><header style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
          <img src={logo} alt="Furniture Hub logo" style={{ width: 64, height: 'auto', display: 'block' }} />
          <h1 style={{ margin: 0 }}>Furniture Hub</h1>
        </header><Home/></>} />
        <Route path="/about" element={<><header style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
          <img src={logo} alt="Furniture Hub logo" style={{ width: 64, height: 'auto', display: 'block' }} />
          <h1 style={{ margin: 0 }}>Furniture Hub</h1>
        </header><About/></>} />
        <Route path="/contact" element={<><header style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
          <img src={logo} alt="Furniture Hub logo" style={{ width: 64, height: 'auto', display: 'block' }} />
          <h1 style={{ margin: 0 }}>Furniture Hub</h1>
        </header><Contact/></>} />
        <Route path="/products" element={<><header style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
          <img src={logo} alt="Furniture Hub logo" style={{ width: 64, height: 'auto', display: 'block' }} />
          <h1 style={{ margin: 0 }}>Furniture Hub</h1>
        </header><Products/></>} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
