import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    // Login fields
    username: '',
    password: '',
    // Registration fields
    name: '',
    dob: '',
    phone: '',
    email: '',
    confirmPassword: '',
    registrationType: 'buyer'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateLoginForm = () => {
    const newErrors = {};

    if (!formData.username) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const validateRegisterForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.registrationType) {
      newErrors.registrationType = 'Please select account type';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = isLogin ? validateLoginForm() : validateRegisterForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/login' : '/api/register';
      let payload;

      if (isLogin) {
        payload = {
          username: formData.username,
          password: formData.password
        };
      } else {
        payload = {
          name: formData.name,
          dob: formData.dob,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
          userType: formData.registrationType
        };
      }

      console.log('Sending to:', endpoint);
      console.log('Payload:', payload);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      console.log('Response status:', response.status);

      // Safely parse JSON only when content-type is application/json
      const contentType = response.headers.get('content-type') || '';
      let data = null;
      let text = null;

      if (contentType.includes('application/json')) {
        try {
          data = await response.json();
          console.log('Response JSON:', data);
        } catch (err) {
          console.warn('Failed to parse JSON response', err);
        }
      } else {
        // Non-JSON response (likely an HTML error from the proxy)
        try {
          text = await response.text();
          console.log('Response text:', text.slice(0, 500));
        } catch (err) {
          console.warn('Failed to read response text', err);
        }
      }

      if (response.ok) {
        // Store token if provided (when JSON)
        if (data && data.token) {
          localStorage.setItem('authToken', data.token);
          localStorage.setItem('userType', data.userType || formData.registrationType);
          // Store user name for profile
          if (isLogin && data.user) {
            localStorage.setItem('userName', data.user.name || 'User');
          } else if (!isLogin) {
            localStorage.setItem('userName', formData.name);
          }
          // Dispatch custom event so App.js re-renders Navbar
          window.dispatchEvent(new Event('authStateChange'));
        }

        // Success: prefer JSON message, otherwise use plain text or generic success
        const successMessage = (data && (data.message || data.msg)) || (text && text) || (isLogin ? 'Login successful!' : 'Registration successful!');
        alert(successMessage);

        // Reset form and redirect based on role
        setFormData({
          username: '',
          password: '',
          name: '',
          dob: '',
          phone: '',
          email: '',
          confirmPassword: '',
          registrationType: 'buyer'
        });

        // After successful auth, navigate based on role
        // Determine role: prefer server-provided userType, then selected registrationType
        const role = (data && (data.userType || (data.user && data.user.userType))) || localStorage.getItem('userType') || formData.registrationType || 'buyer';

        setTimeout(() => {
          // Route based on role
          if (role === 'seller') navigate('/seller-dashboard');
          else if (role === 'admin') navigate('/admin-dashboard');
          else navigate('/home');
        }, 500);
      } else {
        // Error: show JSON message when available, otherwise show raw text
        const errMsg = (data && (data.message || data.error || data.msg)) || (text && text) || 'Something went wrong';
        setErrors({ submit: errMsg });
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      username: '',
      password: '',
      name: '',
      dob: '',
      phone: '',
      email: '',
      confirmPassword: '',
      registrationType: 'buyer'
    });
    setErrors({});
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>
          <p className="subtitle">{isLogin ? 'Sign in to your account' : 'Join us today'}</p>
        </div>

        {errors.submit && <div className="error-message">{errors.submit}</div>}

        <form onSubmit={handleSubmit}>
          {isLogin ? (
            // LOGIN FORM
            <>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter your username"
                />
                {errors.username && <span className="error">{errors.username}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                />
                {errors.password && <span className="error">{errors.password}</span>}
              </div>

              <div className="form-group checkbox">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </>
          ) : (
            // REGISTRATION FORM
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="error">{errors.name}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dob">Date of Birth *</label>
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                  />
                  {errors.dob && <span className="error">{errors.dob}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && <span className="error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Create a password"
                />
                {errors.password && <span className="error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="registrationType">Account Type *</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="registrationType"
                      value="buyer"
                      checked={formData.registrationType === 'buyer'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-text">Buyer</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="registrationType"
                      value="seller"
                      checked={formData.registrationType === 'seller'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-text">Seller</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="registrationType"
                      value="admin"
                      checked={formData.registrationType === 'admin'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-text">Admin</span>
                  </label>
                </div>
                {errors.registrationType && <span className="error">{errors.registrationType}</span>}
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Creating Account...' : 'Register'}
              </button>
            </>
          )}
        </form>

        <div className="toggle-form">
          <p>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              className="toggle-btn"
              onClick={toggleAuthMode}
            >
              {isLogin ? 'Register' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;
