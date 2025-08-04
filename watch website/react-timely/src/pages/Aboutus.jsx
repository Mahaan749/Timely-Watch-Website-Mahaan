import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import FeedbackModal from '../components/FeedbackModal';

const Aboutus = () => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState("");

  // Check login status on component mount and when localStorage changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = localStorage.getItem('isLoggedIn') === 'true';
      const userToken = localStorage.getItem('token');
      setIsLoggedIn(loginStatus);
      setToken(userToken);
    };

    checkLoginStatus();
    
    // Listen for storage changes
    window.addEventListener('storage', checkLoginStatus);
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);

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

  const handleFeedbackClick = () => {
    console.log('Login status:', isLoggedIn);
    console.log('Token:', token);
    console.log('LocalStorage isLoggedIn:', localStorage.getItem('isLoggedIn'));
    
    // Double-check login status
    const currentLoginStatus = localStorage.getItem('isLoggedIn') === 'true';
    const currentToken = localStorage.getItem('token');
    
    if (!currentLoginStatus || !currentToken) {
      setError("Please login to submit feedback");
      return;
    }
    
    setShowFeedback(true);
    setError("");
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    
    console.log('Submit - Login status:', isLoggedIn);
    console.log('Submit - Token:', token);
    
    // Double-check login status
    const currentLoginStatus = localStorage.getItem('isLoggedIn') === 'true';
    const currentToken = localStorage.getItem('token');
    
    if (!currentLoginStatus || !currentToken) {
      setError("Please login to submit feedback");
      return;
    }

    if (feedbackRating === 0) {
      setError("Please select a rating");
      return;
    }

    if (!feedbackComment.trim()) {
      setError("Please write your feedback");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/feedback/website', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentToken}`
        },
        body: JSON.stringify({
          rating: feedbackRating,
          comment: feedbackComment,
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Thank you for your feedback!");
        setShowFeedback(false);
        setFeedbackRating(0);
        setFeedbackComment('');
        setTimeout(() => {
          setSuccess("");
        }, 3000);
      } else {
        setError(data.message || 'Failed to submit feedback');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    }
  };

  return (
    <>
      <header>
        {/* Navigation Bar (unique to this page) */}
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
              <Link to="/about" className="navbar-content size active">About Us</Link>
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
      <main>
        {/* Hero Section Of Aboutus Page */}
        <div className="image-container" style={{ color: "#ffffff" }}>
          <img src="/Images/aboutus3.jpg" alt="Watch" className="aboutus-hero-image" />
          <div className="image-text">
            <p className="aboutus-hero-content-first">Our Story</p>
            <p className="aboutus-hero-content-second">About us</p>
          </div>
          <div className="team-quotes">
            <p className="team-quote-first">"It's better to have a great team than a team of greats"</p>
            <p className="team-quote-second">-Simon Sinek</p>
          </div>
        </div>
        {/* Company Description */}
        <div className="about-company-container">
          <div className="about-company">
            <h2>About The Timely Company</h2>
            <p>The Timely Company is more than a destination for luxury timepieces and fine jewelry; it celebrates craftsmanship, tradition, and community. Rooted in the legacy of renowned industry pioneers, we blend expertise and heritage to set a new benchmark for collectors, offering an unmatched experience that honors the artistry behind every piece.</p>
          </div>
        </div>
        {/* Feedback */}
        <div className="feedback-container">
          <div className="feedback">
            <h2>Give Us Your Feedback To Improve Timely.</h2>
            {error && (
              <div style={{ 
                color: '#721c24', 
                backgroundColor: '#f8d7da', 
                border: '1px solid #f5c6cb', 
                borderRadius: '8px', 
                padding: '12px', 
                margin: '16px auto', 
                maxWidth: '400px', 
                textAlign: 'center' 
              }}>
                {error}
                {!isLoggedIn && (
                  <div style={{ marginTop: '8px' }}>
                    <Link to="/login" style={{ color: '#721c24', textDecoration: 'underline' }}>
                      Click here to login
                    </Link>
                  </div>
                )}
              </div>
            )}
            {success && (
              <div style={{ 
                color: '#155724', 
                backgroundColor: '#d4edda', 
                border: '1px solid #c3e6cb', 
                borderRadius: '8px', 
                padding: '12px', 
                margin: '16px auto', 
                maxWidth: '400px', 
                textAlign: 'center' 
              }}>
                {success}
              </div>
            )}
            <button
              className="auth-button"
              style={{ 
                width: 'auto', 
                margin: '20px auto 0 auto', 
                display: 'block', 
                padding: '12px 32px', 
                fontSize: '18px', 
                border: 'none', 
                borderRadius: '8px', 
                background: isLoggedIn ? 'rgb(181, 118, 81)' : '#6c757d', 
                color: 'white', 
                cursor: isLoggedIn ? 'pointer' : 'not-allowed',
                opacity: isLoggedIn ? 1 : 0.6
              }}
              onClick={handleFeedbackClick}
            >
              {isLoggedIn ? 'Give Feedback' : 'Login to Give Feedback'}
            </button>
            <FeedbackModal
              show={showFeedback}
              onClose={() => {
                setShowFeedback(false);
                setError("");
              }}
              onSubmit={handleFeedbackSubmit}
              rating={feedbackRating}
              setRating={setFeedbackRating}
              comment={feedbackComment}
              setComment={setFeedbackComment}
              productName={"Timely Website"}
              error={error}
            />
          </div>
        </div>
        <div className="meet-our-team" style={{ color: "rgb(72, 72, 72)", backgroundColor: "white", textAlign: 'center', maxWidth: '80vw', margin: '40px auto 0 auto', borderRadius: '12px', padding: '12px 0' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'inherit', fontWeight: 'bold', fontSize: '2.5rem', margin: 0 }}>The Creator</h2>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '32px' }}>
            <div className="card" style={{ maxWidth: '320px', width: '100%' }}>
              <img
                src="/Images/mahaanstha.png"
                alt="Mahaan Shrestha's Chibi"
                style={{ width: "100%", background: 'white', display: 'block', margin: '0 auto' }}
                translate="no"
                draggable="false"
              />
              <div className="card-text">
                <h3 style={{ color: '#333', fontWeight: 'bold', textAlign: 'center' }}>Mahaan Shrestha</h3>
              </div>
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

export default Aboutus; 