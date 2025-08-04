import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("");
  const [color, setColor] = useState("");
  const [design, setDesign] = useState("");
  const [isSearchVisible, setIsSearchVisible] = useState(true);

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
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Handle scroll to hide/show search bar
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsSearchVisible(scrollTop < 100); // Hide after scrolling 100px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getUnique = (arr, key) => [...new Set(arr.map(item => item[key]))];
  const colorOptions = getUnique(products, "color");
  const designOptions = getUnique(products, "style");

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase()) ||
      product.style.toLowerCase().includes(search.toLowerCase());
    let matchesPrice = true;
    if (price) {
      const [min, max] = price.split('-').map(Number);
      matchesPrice = product.price >= min && product.price <= max;
    }
    const matchesColor = !color || product.color === color;
    const matchesDesign = !design || product.style === design;
    return matchesSearch && matchesPrice && matchesColor && matchesDesign;
  });

  const clearAll = () => {
    setSearch("");
    setPrice("");
    setColor("");
    setDesign("");
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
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
              <Link to="/product" className="navbar-content size active"> Product</Link>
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
      {/* Announcement Panel - normal flow, not fixed */}
      <div className="product-panel" style={{ backgroundColor: "#534B52", color: "white", textAlign: 'center', width: '100%' }}>
        Cash on Delivery Available All Over Nepal | Free Home Delivery
      </div>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Search & Filter Bar */}
        <div style={{
          marginTop: 24,
          marginBottom: 16,
          background: 'rgb(252, 245, 235)',
          borderBottom: '1px solid #eee',
          padding: '10px 0',
          width: '100%',
        }}>
          <div style={{
            width: '100%',
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: '0 20px',
          }}>
            {/* Search Input Row */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <input
                type="text"
                placeholder="Search products by name, category, or design..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  maxWidth: 600,
                  padding: '14px 20px',
                  fontSize: 16,
                  border: '2px solid #ddd',
                  borderRadius: 25,
                  outline: 'none',
                  transition: 'border-color 0.3s',
                }}
              />
            </div>
            {/* Filters Row */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 15,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              {/* Price Filter */}
              <select
                value={price}
                onChange={e => setPrice(e.target.value)}
                style={{
                  minWidth: 160,
                  padding: '12px',
                  border: '2px solid #ddd',
                  borderRadius: 8,
                  fontSize: 15,
                  outline: 'none',
                }}
              >
                {/* priceRanges.map(opt => ( */}
                <option key="all" value="">All</option>
                <option key="under5000" value="0-5000">Under Rs.5,000</option>
                <option key="5000to10000" value="5000-10000">Rs.5,000 - Rs.10,000</option>
                <option key="10000to15000" value="10000-15000">Rs.10,000 - Rs.15,000</option>
                <option key="above15000" value="15000-999999">Above Rs.15,000</option>
              </select>
              {/* Color Filter */}
              <select
                value={color}
                onChange={e => setColor(e.target.value)}
                style={{
                  minWidth: 140,
                  padding: '12px',
                  border: '2px solid #ddd',
                  borderRadius: 8,
                  fontSize: 15,
                  outline: 'none',
                }}
              >
                <option value="">All Colors</option>
                {colorOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {/* Design Filter */}
              <select
                value={design}
                onChange={e => setDesign(e.target.value)}
                style={{
                  minWidth: 140,
                  padding: '12px',
                  border: '2px solid #ddd',
                  borderRadius: 8,
                  fontSize: 15,
                  outline: 'none',
                }}
              >
                <option value="">All Designs</option>
                {designOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {/* Clear Button */}
              <button
                onClick={clearAll}
                style={{
                  padding: '12px 24px',
                  background: '#534B52',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 25,
                  fontSize: 16,
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background 0.3s',
                  minWidth: 120,
                }}
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
        {/* Watches Container - fills available space */}
        <div className="all-product-container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
          <div className="product-container" style={{
            width: "80%",
            flex: 1,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: filteredProducts.length === 0 ? "center" : "flex-start",
            gap: "20px",
            transition: 'min-height 0.3s',
          }}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product.id} className="product">
                  <img src={product.image} alt="product-image" className="product-image" />
                  <div className="product-details">
                    <div className="product-category">{product.category}</div>
                    <h3 className="product-name">{product.name}</h3>
                    <div style={{ fontSize: "12px", color: "#666", marginBottom: "5px" }}>
                      Style: {product.style} • Color: {product.color}
                    </div>
                    <div className="product-price">
                      <div className="product-new-price">Rs.{product.price.toLocaleString()}</div>
                    </div>
                    <Link to={`/product/${product.id}`} className="product-button">Select Options</Link>
                  </div>
                </div>
              ))
            ) : (
              <div style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "40vh",
                width: "100%",
                gap: "20px",
                marginTop: 0
              }}>
                <div style={{
                  fontSize: "40px",
                  fontFamily: "Georgia, 'Times New Roman', Times, serif",
                  fontWeight: "bold",
                  color: "green",
                  textAlign: "center"
                }}>
                  No Products Found
                </div>
                <p style={{
                  fontSize: "18px",
                  color: "#666",
                  textAlign: "center",
                  maxWidth: "400px"
                }}>
                  No watches match your search criteria. Try adjusting your filters or browse all our products.
                </p>
                <button
                  onClick={clearAll}
                  style={{
                    padding: "12px 24px",
                    backgroundColor: "#534B52",
                    color: "white",
                    border: "none",
                    borderRadius: "25px",
                    fontSize: "16px",
                    cursor: "pointer",
                    transition: "background-color 0.3s"
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            )}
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
    </div>
  );
};

export default ProductPage; 