import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Check if user is admin
  const isAdmin = () => {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const userData = JSON.parse(user);
        return userData.role === 'admin';
      } catch (error) {
        return false;
      }
    }
    return false;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    setShowPopup(false);

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setShowPopup(true);
      setLoading(false);
      setTimeout(() => setShowPopup(false), 2500);
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setShowPopup(true);
      setLoading(false);
      setTimeout(() => setShowPopup(false), 2500);
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccess('Registered successfully!');
        setShowPopup(true);
        setFormData({ username: '', name: '', email: '', phone: '', password: '', confirmPassword: '' });
        // Auto-login after registration
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('token', data.token);
        localStorage.setItem('isLoggedIn', 'true');
        if (data.role === 'admin') {
          localStorage.setItem('adminToken', data.token);
          localStorage.setItem('adminUser', JSON.stringify(data));
        }
        setTimeout(() => {
          setShowPopup(false);
          if (data.role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/');
          }
        }, 2000);
      } else {
        if (data.message && data.message.includes('User already exists')) {
          setError('Email is already used');
        } else if (data.message && data.message.includes('password')) {
          setError('Password is too short');
        } else {
          setError(data.message || 'Registration failed');
        }
        setShowPopup(true);
        setTimeout(() => setShowPopup(false), 2500);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <div id="navBar">
          <div className="container">
            <div className="logo logo-flex">
              <img src="/icons_images/hourglass.png" alt="hourglass-icon" className="hourglass-icon" />
              <Link to="/" className="logo-second size">TIMELY</Link>
              <p className="trademark">&trade;</p>
            </div>
            <div className="home logo-flex">
              <img src="/icons_images/home.png" alt="home-icon" className="icons" />
              <Link to="/" className="navbar-content size">Home</Link>
            </div>
            <div className="Product logo-flex">
              <img src="/icons_images/product.png" alt="product-icon" className="icons" />
              <Link to="/product" className="navbar-content size"> Product</Link>
            </div>
            <div className="research logo-flex">
              <img src="/icons_images/research.png" alt="research-icon" className="icons" />
              <Link to="/research" className="navbar-content size">Research</Link>
            </div>
            <div className="aboutus logo-flex">
              <img src="/icons_images/aboutus.png" alt="aboutus-icon" className="icons" />
              <Link to="/about" className="navbar-content size">About Us</Link>
            </div>
            {/* Admin button - only show for admin users */}
            {isAdmin() && (
              <div className="admin logo-flex">
                <img src="/icons_images/research.png" alt="admin-icon" className="icons" />
                <Link to="/admin" className="navbar-content size">Admin</Link>
              </div>
            )}
          </div>
        </div>
        <div className="under-div"></div>
      </header>
      <main>
        <div className="auth-container" style={{ marginTop: '40px', marginBottom: '40px' }}>
          <div className="auth-form">
            <h2>Create Your Account</h2>
            {showPopup && (error || success) && (
              <div className="error-message" style={{
                background: success ? '#d4edda' : '#f8d7da',
                color: success ? '#155724' : '#721c24',
                border: success ? '1px solid #c3e6cb' : '1px solid #f5c6cb',
                borderRadius: '6px',
                padding: '12px',
                marginBottom: '18px',
                textAlign: 'center',
                fontWeight: 600,
                fontSize: '16px',
                zIndex: 1000
              }}>
                {error || success}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="form-input"
                  minLength="6"
                />
                <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="checkbox"
                    id="showPassword"
                    checked={showPassword}
                    onChange={() => setShowPassword((prev) => !prev)}
                    style={{ marginRight: '6px' }}
                  />
                  <label htmlFor="showPassword" style={{ fontSize: '14px', cursor: 'pointer' }}>
                    Show Password
                  </label>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="form-input"
                  minLength="6"
                />
              </div>
              <button type="submit" className="auth-button" disabled={loading}>
                {loading ? 'Creating Account...' : 'Register'}
              </button>
            </form>
            <div className="auth-links" style={{ marginTop: '16px', textAlign: 'center' }}>
              <span>Already have an account? <Link to="/login">Login</Link></span>
            </div>
          </div>
        </div>
      </main>
      <footer style={{ marginTop: 'auto' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            width: '100vw',
            maxWidth: '100vw',
            flexWrap: 'wrap',
            paddingTop: 30,
            margin: 0,
            boxSizing: 'border-box',
          }}
        >
          <div className="footer-content">
            <div className="company-logo">
              <img src="/icons_images/hourglass-white.png" alt="company-logo" className="footer-company-logo" style={{ height: "30px", width: "20px" }} />
              <div className="company-logo-first">
                <h1 className="logo-content">TIMELY</h1>
                <p className="logo-content-trademark">&trade;</p>
              </div>
            </div>
          </div>
          <div className="footer-content">
            <h3>Contact Us</h3>
            <p>Email: Timely24@gmail.com</p>
            <p>Phone: 01-5970012</p>
            <p>Address: Mahakavi Marg, Kathmandu</p>
          </div>
          <div className="footer-content">
            <h3>Quick Links</h3>
            <div className="links"><Link to="/">Home</Link></div>
            <div className="links"><Link to="/product">Product</Link></div>
            <div className="links"><Link to="/research">Research</Link></div>
            <div className="links"><Link to="/about">About Us</Link></div>
            <div className="links"><Link to="/login">Login</Link></div>
          </div>
          <div className="footer-content">
            <h3>Follow Us</h3>
            <div className="socials">
              <a href="#"><img src="/icons_images/facebook.png" alt="fb-logo" className="footer-socials-icons" /></a>
              <a href="#"><img src="/icons_images/instagram.png" alt="insta-logo" className="footer-socials-icons" /></a>
              <a href="#"><img src="/icons_images/twitter.png" alt="twitter-logo" className="footer-socials-icons" /></a>
              <a href="#"><img src="/icons_images/linkedin.png" alt="linkedin-logo" className="footer-socials-icons" /></a>
            </div>
          </div>
          <div className="bottombar">
            <p>&copy; 2025 Timely. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Register; 