import React from 'react';
import { Link } from 'react-router-dom';

const OrderConfirmed = () => (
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
          <div className="login logo-flex">
            <img src="/icons_images/signin.png" alt="login-icon" className="icons" />
            <Link to="/login" className="navbar-content size">Login</Link>
          </div>
        </div>
      </div>
      <div className="under-div"></div>
    </header>
    <main style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgb(252, 245, 235)' }}>
      <div style={{ background: '#fff', borderRadius: 18, boxShadow: '0 2px 16px rgba(0,0,0,0.08)', padding: '48px 36px', maxWidth: 420, textAlign: 'center', marginTop: 60, marginBottom: 60 }}>
        <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: 18 }}>
          <circle cx="35" cy="35" r="35" fill="#534B52"/>
          <path d="M20 36L31 47L50 28" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h2 style={{ color: '#222', fontWeight: 700, marginBottom: 12 }}>Your Order has been Confirmed!</h2>
        <p style={{ color: '#444', fontSize: 17, marginBottom: 18 }}>Thank you for your order.<br/>We have received your request and will process it soon.</p>
        <Link to="/product" style={{ display: 'inline-block', marginTop: 18, padding: '12px 32px', background: '#534B52', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 16, textDecoration: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>Continue Shopping</Link>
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

export default OrderConfirmed; 