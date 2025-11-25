import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaSignOutAlt } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';
import '../styles/Profile.css';

const Profile = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  
  const userName = localStorage.getItem('userName') || 'User';
  const userType = localStorage.getItem('userType') || 'buyer';

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
    setIsDropdownOpen(false);
    // Dispatch custom event so App.js re-renders and hides Navbar
    window.dispatchEvent(new Event('authStateChange'));
    navigate('/auth');
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  return (
    <div className="profile-container">
      <button className="profile-button" onClick={toggleDropdown}>
        <FaUser size={18} />
        <span className="profile-text">Profile</span>
        <FiChevronDown size={16} className={`chevron ${isDropdownOpen ? 'open' : ''}`} />
      </button>

      {isDropdownOpen && (
        <div className="profile-dropdown">
          {/* User Info Section */}
          <div className="profile-header">
            <div className="user-avatar">
              <FaUser size={24} />
            </div>
            <div className="user-info">
              <p className="user-name">{userName}</p>
              <p className="user-type">{userType}</p>
            </div>
          </div>

          <hr className="divider" />

          {/* Navigation Links */}
          <div className="profile-nav">
            <Link 
              to="/home"
              className="profile-link"
              onClick={closeDropdown}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="profile-link"
              onClick={closeDropdown}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="profile-link"
              onClick={closeDropdown}
            >
              Contact
            </Link>
          </div>

          <hr className="divider" />

          {/* Logout Button */}
          <button 
            className="logout-link"
            onClick={handleLogout}
          >
            <FaSignOutAlt size={16} />
            <span>Logout</span>
          </button>
        </div>
      )}

      {/* Backdrop to close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div className="profile-backdrop" onClick={closeDropdown} />
      )}
    </div>
  );
};

export default Profile;
