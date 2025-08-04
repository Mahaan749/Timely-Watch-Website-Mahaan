import React from "react";
import { Link } from 'react-router-dom';

const Homepage = () => {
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
              <Link to="/" className="navbar-content size active">Home</Link>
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
      <main>
        <div className="panel" style={{ color: "white", backgroundColor: "#534B52" }}>
          <h4>Discover Our latest Watches.</h4>
          <p>Shop Now</p>
        </div>
        {/* Hero Section - clickable to Product Page */}
        <div className="hero-section">
          <img src="/Images/hero-img.jpg" alt="hero-img" className="hero-image" translate="no" draggable="false" />
          <div className="hero-content">
            <h1 className="hero-content-first">Explore Our Watches.</h1>
            <Link to="/product" style={{ textDecoration: 'none' }}>
              <span className="hero-content-second" style={{ display: 'inline-block', border: '2px solid #fff', borderRadius: '8px', padding: '8px 24px', color: '#fff', fontWeight: 'bold', marginTop: '16px' }}>Explore</span>
            </Link>
          </div>
        </div>
        <div className="top-sellers" style={{ backgroundColor: "rgb(252, 245, 235)" }}>
          <p style={{ color: "green" }}>Our Most Loved Watches</p>
          <div className="top-seller-container">
            <div className="top-selling-watches">
              {/* Product 1 */}
              <div className="product">
                <img src="/Images/product13.jpg" alt="product-image" className="product-image" />
                <div className="product-details">
                  <div className="product-category">Men's Watch</div>
                  <h3 className="product-name">Series Classical -42 mm Men Watch</h3>
                  <div className="product-price">
                    <div className="product-new-price">Rs.8990</div>
                  </div>
                  <Link className="product-button" to="/product/13">Select Options</Link>
                </div>
              </div>
              {/* Product 2 */}
              <div className="product">
                <img src="/Images/product1.jpg" alt="product-image" className="product-image" />
                <div className="product-details">
                  <div className="product-category">Men's Watch</div>
                  <h3 className="product-name">Series Astamangal(Blue) -42 mm Men Watch</h3>
                  <div className="product-price">
                    <div className="product-new-price">Rs.11,990</div>
                  </div>
                  <Link className="product-button" to="/product/1">Select Options</Link>
                </div>
              </div>
              {/* Product 3 */}
              <div className="product">
                <img src="/Images/product15.jpg" alt="product-image" className="product-image" />
                <div className="product-details">
                  <div className="product-category">Unisex Watch</div>
                  <h3 className="product-name">Series Black -42 mm Unisex Watch</h3>
                  <div className="product-price">
                    <div className="product-new-price">Rs.8990</div>
                  </div>
                  <Link className="product-button" to="/product/15">Select Options</Link>
                </div>
              </div>
              {/* Product 4 */}
              <div className="product">
                <img src="/Images/product16.jpg" alt="product-image" className="product-image" />
                <div className="product-details">
                  <div className="product-category">Men's Watch</div>
                  <h3 className="product-name">Series Mandala (Om Namah Shivaya) -36 mm Watch</h3>
                  <div className="product-price">
                    <div className="product-new-price">Rs.8990</div>
                  </div>
                  <Link className="product-button" to="/product/16">Select Options</Link>
                </div>
              </div>
              {/* Product 5 */}
              <div className="product">
                <img src="/Images/product3.jpg" alt="product-image" className="product-image" />
                <div className="product-details">
                  <div className="product-category">Men's Watch</div>
                  <h3 className="product-name">Series Kasthamandap -42 mm Watch</h3>
                  <div className="product-price">
                    <div className="product-new-price">Rs.6990</div>
                  </div>
                  <Link className="product-button" to="/product/3">Select Options</Link>
                </div>
              </div>
              {/* Product 6 */}
              <div className="product">
                <img src="/Images/product4.jpg" alt="product-image" className="product-image" />
                <div className="product-details">
                  <div className="product-category">Men's Watch</div>
                  <h3 className="product-name">Series Mandala(Ganesh) -42 mm Watch</h3>
                  <div className="product-price">
                    <div className="product-new-price">Rs.5990</div>
                  </div>
                  <Link className="product-button" to="/product/4">Select Options</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Aboutus Page Overview - clickable to About Us */}
        <Link to="/about" style={{ textDecoration: 'none' }}>
          <div className="aboutus-Overview">
            <div className="aboutus-title-container">
              <p className="aboutusPage-title">Who We Are</p>
            </div>
            <div className="aboutus-content-section">
              <div className="aboutus-content">
                <p className="aboutus-content-heading">About The Timely Company</p>
                <p className="aboutus-content-history">
                  The Timely Company is more than a destination for luxury timepieces and fine jewelry; it celebrates craftsmanship, tradition, and community. Rooted in the legacy of renowned industry pioneers, we blend expertise and heritage to set a new benchmark for collectors, offering an unmatched experience that honors the artistry behind every piece.
                  <br />
                  <span style={{ color: "rgb(110, 74, 188)", fontSize: "15.6px" }}>Click For More..</span>
                  <br /><br />
                </p>
              </div>
              {/* Image slider */}
              <div className="slider-container">
                <img src="/Images/mahaanstha.png" alt="Who We Are Image" className="image-slide" translate="no" draggable="false" />
              </div>
            </div>
          </div>
        </Link>
        {/* ResearchPage Overview - clickable to Research */}
        <Link to="/research" style={{ textDecoration: 'none' }}>
          <div className="research-overview-container">
            <div className="research-overview">
              <p className="research-title">RESEARCH & INNOVATIONS</p>
              <div className="research-content">
                <p>Discover the inspirations behind our website.</p>
                <p>We've analyzed industry-leading watch websites to craft a seamless and elegant design, balancing functionality and aesthetics.</p>
              </div>
              <div className="research-comparision-container">
                <div className="comparision-item">
                  <p>Reference Website</p>
                  <div className="comparision-image-container">
                    <img src="/Images/research9.png" alt="Reference Website Image" className="comparision-image" />
                  </div>
                </div>
                <div className="comparision-item">
                  <p>Our Website</p>
                  <div className="comparision-image-container">
                    <img src="/Images/research10.png" alt="Our Website Image" className="comparision-image" />
                  </div>
                </div>
              </div>
              <div className="research-button-container">
                <span className="research-btn" style={{ background: '#444', color: '#fff', borderRadius: '16px', padding: '16px 32px', fontWeight: 'bold', fontSize: '1.2rem', display: 'inline-block', marginTop: '24px' }}>View Full Research</span>
              </div>
            </div>
          </div>
        </Link>
        {/* Customer Reviews */}
        <div className="homepage-customer-review" style={{ backgroundColor: "antiquewhite", paddingBottom: "60px" }}>
          <p className="happy-customers">Happy Customers</p>
          <div className="customer-review-section-container">
            <div className="customer-review-section">
              {/* First Customer */}
              <div className="customer-review-container">
                <div className="customer-image-container">
                  <img src="/Customer_images/customer1.jpg" alt="customer-image" className="customer-image" />
                </div>
                <div className="star-icons">
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                </div>
                <div className="customer-review">
                  <p>Well made watch that looks great and gets lots of attention for it's unique appearance. Loved it alot.</p>
                </div>
                <div className="customer-details">
                  <p className="customer-name">Roshani Shrestha</p>
                  <p className="customer-address">/ Kathmandu</p> 
                </div>
              </div>
              {/* Second Customer */}
              <div className="customer-review-container">
                <div className="customer-image-container">
                  <img src="/Customer_images/customer2.png" alt="customer-image" className="customer-image" />
                </div>
                <div className="star-icons">
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                </div>
                <div className="customer-review">
                  <p>Easy to order, delivery to Chitwan in under 5 days, watch well protected/padded. Overall very pleased. Thank you.</p>
                </div>
                <div className="customer-details">
                  <p className="customer-name">Raju Thapa</p>
                  <p className="customer-address">/ Chitwan</p>
                </div>
              </div>
              {/* Third Customer */}
              <div className="customer-review-container">
                <div className="customer-image-container">
                  <img src="/Customer_images/customer3.png" alt="customer-image" className="customer-image" />
                </div>
                <div className="star-icons">
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                </div>
                <div className="customer-review">
                  <p>I like the feel of the Timely watch, it is light weight and the style is unique and classy at the same time. Attention to detail is clearly seen in the product.</p>
                </div>
                <div className="customer-details">
                  <p className="customer-name">Krishna Tamang</p>
                  <p className="customer-address">/ Pokhara</p>
                </div>
              </div>
              {/* Fourth Customer */}
              <div className="customer-review-container">
                <div className="customer-image-container">
                  <img src="/Customer_images/customer4.jpeg" alt="customer-image" className="customer-image" />
                </div>
                <div className="star-icons">
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                  <img src="/icons_images/star.png" className="stars" />
                </div>
                <div className="customer-review">
                  <p>Watch looks very nice on the wrist and I get a lot of compliments on the watch.</p>
                </div>
                <div className="customer-details">
                  <p className="customer-name">Ojaswee Gajurel</p>
                  <p className="customer-address">/ Mustang</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Product Trust Panel */}
        <div className="product-trust">
          <div className="product-trust-since">
            <img src="/icons_images/trust.png" alt="trust-logo" className="trust-logo" />
            <p style={{ color: '#222', fontWeight: 'bold' }}>Trusted <b>since 2006</b></p>
          </div>
          <div className="product-trust-since">
            <img src="/icons_images/trust.png" alt="trust-logo" className="trust-logo" />
            <p style={{ color: '#222', fontWeight: 'bold' }}><b>10000+</b> Five Star Review</p>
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

export default Homepage; 