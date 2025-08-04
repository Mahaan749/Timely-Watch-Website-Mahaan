import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [productId, setProductId] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const token = localStorage.getItem('token');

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

  useEffect(() => {
    // Fetch products for dropdown
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      setError("Please login to submit feedback");
      return;
    }

    if (!productId) {
      setError("Please select a product");
      return;
    }

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }

    if (!feedback.trim()) {
      setError("Please write your feedback");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId,
          rating,
          comment: feedback
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Thank you for your feedback!");
        setRating(0);
        setHover(0);
        setFeedback("");
        setProductId("");
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else {
        setError(data.message || 'Failed to submit feedback');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Navigation Bar */}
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
            <div className="login logo-flex">
              <img src="/icons_images/signin.png" alt="login-icon" className="icons" />
              <Link to="/login" className="navbar-content size">Login</Link>
            </div>
          </div>
        </div>
        <div className="under-div"></div>
      </header>
      <div className="auth-container">
        <form className="auth-form" onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
          <h2 style={{ marginBottom: 24 }}>Feedback</h2>
          {error && <div className="error-message" style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
          {success && <div style={{ color: 'green', marginBottom: 16 }}>{success}</div>}
          {!isLoggedIn && (
            <div style={{ color: 'orange', marginBottom: 16, padding: 12, backgroundColor: '#fff3cd', borderRadius: 8 }}>
              Please <Link to="/login" style={{ color: '#856404' }}>login</Link> to submit feedback
            </div>
          )}
          <div className="form-group">
            <label htmlFor="product">Select Product</label>
            <select
              id="product"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="form-input"
              required
              disabled={!isLoggedIn}
            >
              <option value="">Choose a product...</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} - ${product.price}
                </option>
              ))}
            </select>
          </div>
          <div className="star-icons" style={{ fontSize: '2rem', margin: '12px 0', textAlign: 'center' }}>
            {[1,2,3,4,5].map((star) => (
              <span
                key={star}
                tabIndex={-1}
                style={{
                  cursor: 'pointer',
                  color: (hover || rating) >= star ? '#FFD700' : '#ccc',
                  fontSize: '2.3rem',
                  transition: 'color 0.2s',
                  marginRight: 4,
                  outline: 'none',
                  boxShadow: 'none',
                }}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                aria-label={star + ' star'}
              >
                {(hover || rating) >= star ? '★' : '☆'}
              </span>
            ))}
          </div>
          <textarea
            className="form-input"
            style={{ width: '100%', minHeight: '80px', margin: '20px 0', borderRadius: '8px', border: '1.5px solid #ccc', padding: '12px', fontSize: '16px', fontFamily: 'inherit' }}
            placeholder="Write your feedback here..."
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
          />
          <button
            className="auth-button"
            type="submit"
            style={{ width: '100%', marginTop: 16 }}
            disabled={loading || !isLoggedIn}
          >
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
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

export default Feedback; 