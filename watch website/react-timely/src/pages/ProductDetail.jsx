import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import OrderConfirmed from './OrderConfirmed'; // (for future use, but actual import will be in App.jsx)
import FeedbackModal from '../components/FeedbackModal';

const KHALTI_PUBLIC_KEY = 'test_public_key_dc74b7a5a5a54a5c8e6e9b6e7b7b7b7b';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [customBand, setCustomBand] = useState({});
  const [showCaseCustomize, setShowCaseCustomize] = useState(false);
  const [customCase, setCustomCase] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState('');
  const khaltiScriptLoaded = useRef(false);
  const navigate = useNavigate();
  const [popup, setPopup] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [pendingPaymentMethod, setPendingPaymentMethod] = useState("");
  const [showOnlinePaymentOptions, setShowOnlinePaymentOptions] = useState(false);
  const [address, setAddress] = useState({
    street: '', city: '', state: '', zipCode: '', country: '', phone: ''
  });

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
    if (!id) {
      console.error('No product ID provided');
      return;
    }
    
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Product not found');
        }
        return res.json();
      })
      .then(data => {
        console.log('Product data received:', data);
        setProduct(data);
        // Recommended defaults for band
        let recommendedBand = {
          material: 'Stainless Steel',
          type: 'Bracelet',
          color: 'Silver',
          clasp: 'Oysterlock',
        };
        if (data.band) {
          recommendedBand = {
            material: data.band.material || recommendedBand.material,
            type: data.band.type || recommendedBand.type,
            color: data.band.color || recommendedBand.color,
            clasp: data.band.clasp || recommendedBand.clasp,
          };
        }
        setCustomBand(recommendedBand);
        // Recommended defaults by product name
        let recommendedCase = {
          size: '42',
          material: 'Stainless Steel',
          shape: 'Round',
          back: 'Solid',
        };
        if (data.name === 'Luxury Chronograph Watch') {
          recommendedCase = { size: '44', material: 'Stainless Steel', shape: 'Round', back: 'Solid' };
        } else if (data.name === 'Sport Digital Watch') {
          recommendedCase = { size: '42', material: 'Plastic', shape: 'Rectangle', back: 'Screw-down' };
        } else if (data.name === 'Casual Analog Watch') {
          recommendedCase = { size: '40', material: 'Polished Wood', shape: 'Round', back: 'Snap-on' };
        } else if (data.name === 'Smart Fitness Watch') {
          recommendedCase = { size: '41', material: 'Titanium', shape: 'Square', back: 'Solid' };
        }
        setCustomCase({
          size: data.case?.size || recommendedCase.size,
          material: data.case?.material || recommendedCase.material,
          shape: data.case?.shape || recommendedCase.shape,
          back: data.case?.back || recommendedCase.back,
        });
      })
      .catch(error => {
        console.error('Error fetching product:', error);
        setProduct(null);
      });
  }, [id]);

  useEffect(() => {
    if (!khaltiScriptLoaded.current) {
      const script = document.createElement('script');
      script.src = 'https://khalti.com/static/khalti-checkout.js';
      script.async = true;
      script.onload = () => { khaltiScriptLoaded.current = true; };
      document.body.appendChild(script);
    }
  }, []);

  const openKhalti = () => {
    if (!window.KhaltiCheckout) {
      alert('Khalti SDK not loaded yet. Please try again in a moment.');
      return;
    }
    const config = {
      publicKey: KHALTI_PUBLIC_KEY,
      productIdentity: product.id, // Changed from _id to id
      productName: product.name,
      productUrl: window.location.href,
      eventHandler: {
        onSuccess(payload) {
          fetch('http://localhost:5000/api/verify-khalti', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              token: payload.token,
              amount: payload.amount,
            }),
          })
            .then(res => res.json())
            .then(data => {
              if (data.success) {
                setShowModal(false);
                navigate('/payment-success');
              } else {
                navigate('/order-confirmed');
              }
            });
        },
        onError(error) {
          // Instead of alert, redirect to order confirmed page
          setShowModal(false);
          navigate('/order-confirmed');
        },
        onClose() {
          // Modal closed
        },
      },
      paymentPreference: [
        'KHALTI', 'EBANKING', 'MOBILE_BANKING', 'CONNECT_IPS', 'SCT',
      ],
    };
    const checkout = new window.KhaltiCheckout(config);
    checkout.show({ amount: product.price * quantity * 100 }); // Khalti expects amount in paisa
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    // Submit feedback to backend
    await fetch('http://localhost:5000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product: product.id, // Changed from _id to id
        rating: feedbackRating,
        comment: feedbackComment,
      })
    });
    setShowFeedback(false);
    setFeedbackRating(0);
    setFeedbackComment('');
  };

  const handleOrderClick = (paymentMethod) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setPopup('Please log in to place an order.');
      setTimeout(() => {
        setPopup("");
        navigate('/login');
      }, 3000);
      return;
    }
    setPendingPaymentMethod(paymentMethod);
    setShowAddressForm(true);
  };

  const handleOnlinePaymentClick = () => {
    setShowOnlinePaymentOptions(true);
  };

  const handleBackToPaymentOptions = () => {
    setShowOnlinePaymentOptions(false);
  };

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    setShowAddressForm(false);
    await handlePlaceOrder(pendingPaymentMethod, address);
    setAddress({ street: '', city: '', state: '', zipCode: '', country: '', phone: '' });
    setPendingPaymentMethod("");
  };

  const handlePlaceOrder = async (paymentMethod, shippingAddress) => {
    let token = localStorage.getItem('token');
    if (!token) {
      // Try to get token from user object in localStorage
      const user = localStorage.getItem('user');
      if (user) {
        try {
          token = JSON.parse(user).token;
        } catch (e) { token = null; }
      }
    }
    if (!token) {
      setPopup('Please log in to place an order.');
      setTimeout(() => {
        setPopup("");
        navigate('/login');
      }, 3000);
      return;
    }
    const orderData = {
      products: [
        {
          product: product.id, // Changed from _id to id
          quantity,
          price: product.price,
        }
      ],
      shippingAddress: shippingAddress || {
        street: '', city: '', state: '', zipCode: '', country: '', phone: ''
      },
      paymentMethod,
    };
    
    try {
      console.log('Sending order data:', orderData);
      console.log('Token:', token);
      
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const result = await response.json();
        console.log('Order created successfully:', result);
        setShowModal(false);
        navigate('/order-confirmed');
      } else {
        const errorData = await response.json();
        console.error('Order failed:', errorData);
        alert(`Order failed: ${errorData.message || 'Please try again.'}`);
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  const bandMaterials = [
    'Stainless Steel', 'Stainless Wood', 'Pure leather', 'Nylon', 'Rubber', 'Silicone', 'Gold', 'Silver', 'Titanium'
  ];
  const bandTypes = ['Bracelet', 'Nylon', 'Strap', 'Link', 'Mesh', 'Rubber', 'Leather'];
  const bandColors = ['Light-brown', 'Black', 'Silver', 'Gold', 'Blue', 'Brown', 'White', 'Red'];
  const bandClasps = ['Oysterlock', 'Double Pusher', 'Foldover', 'Butterfly', 'Buckle', 'Deployment'];

  const caseSizes = ['41', '42', '34', '36', '38', '40', '44'];
  const caseMaterials = ['Stainless Steel', 'Polished Wood', 'Gold', 'Silver', 'Titanium', 'Plastic', 'Ceramic'];
  const caseShapes = ['Round', 'Round Dial', 'Square', 'Rectangle', 'Oval', 'Tonneau'];
  const caseBacks = ['Solid', 'Transparent', 'Screw-down', 'Snap-on'];

  if (!product) return <div style={{ padding: 40, color: 'red', fontWeight: 'bold' }}>Loading product...</div>;

  // Render original HTML layout for product 1 and 2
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
      <main style={{ background: 'rgb(252, 245, 235)', minHeight: '100vh', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minHeight: '100vh' }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', background: 'transparent', borderRadius: 24, boxShadow: '0 2px 16px rgba(0,0,0,0.04)', maxWidth: 1100, margin: '40px auto 40px auto', marginTop: 60, marginBottom: 60, overflow: 'visible' }}>
            <div style={{ background: '#f7ecd7', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, borderTopLeftRadius: 24, borderBottomLeftRadius: 24 }}>
              <img src={product.image} alt="watch-image" style={{ width: 340, height: 340, borderRadius: 32, objectFit: 'cover', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }} />
            </div>
            <div style={{ minWidth: 400, maxWidth: 500, background: '#fff', borderTopRightRadius: 24, borderBottomRightRadius: 24, padding: '32px 40px', boxShadow: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ color: 'red', fontWeight: 600, fontSize: 20, marginBottom: 8, textAlign: 'left' }}>Winter Sale!!</div>
              <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 6, color: '#444', textAlign: 'left' }}>{product.name}</div>
              <div style={{ color: '#888', fontSize: 15, marginBottom: 4 }}>Item no. {product.id}</div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <div style={{ background: '#eee', borderRadius: 6, padding: '2px 10px', fontSize: 13, color: '#444' }}>IN STOCK</div>
                <div style={{ background: '#eee', borderRadius: 6, padding: '2px 10px', fontSize: 13, color: '#444' }}>TRADE-IN ELIGIBLE</div>
                <div style={{ fontSize: 13, color: '#222', fontWeight: 500, marginLeft: 8 }}>Condition : <span style={{ fontWeight: 700 }}>New</span></div>
              </div>
              <div style={{ color: 'red', fontWeight: 700, fontSize: 32, margin: '10px 0' }}>Rs.{product.price.toLocaleString()}</div>
              <div style={{ margin: '24px 0 0 0' }}>
                <div style={{ fontWeight: 700, fontSize: 22, borderBottom: '2px solid #222', marginBottom: 16, paddingBottom: 4, color: 'black' }}>Product Details</div>
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontWeight: 700, fontSize: 18, margin: '10px 0 5px 0', color: 'black' }}>CASE</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>CASE SIZE</span><span style={{ color: 'black', opacity: 1 }}>{customCase.size || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>CASE MATERIAL</span><span style={{ color: 'black', opacity: 1 }}>{customCase.material || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>CASE SHAPE</span><span style={{ color: 'black', opacity: 1 }}>{customCase.shape || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>CASE BACK</span><span style={{ color: 'black', opacity: 1 }}>{customCase.back || '-'}</span>
                    </div>
                  </div>
                </div>
                {product.name === 'Customizable Watch' && (
                  <>
                    <button onClick={() => setShowCaseCustomize(v => !v)} style={{ marginTop: 14, marginBottom: showCaseCustomize ? 10 : 0, padding: '8px 18px', borderRadius: 6, border: showCaseCustomize ? '2.5px solid #534B52' : '1.5px solid #bbb', background: showCaseCustomize ? '#ede6f7' : '#f7ecd7', color: '#222', fontWeight: 600, cursor: 'pointer', fontSize: 15, boxShadow: showCaseCustomize ? '0 2px 8px #b9a7e6' : 'none' }}>Customize</button>
                    {showCaseCustomize && (
                      <div style={{ background: '#ede6f7', borderRadius: 12, boxShadow: '0 2px 12px #b9a7e6', padding: '18px 20px', marginTop: 8, display: 'flex', flexDirection: 'column', gap: 18, border: '2.5px solid #534B52' }}>
                        <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                          Case Size:
                          <select value={customCase.size} onChange={e => setCustomCase(c => ({ ...c, size: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                            {caseSizes.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        </label>
                        <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                          Case Material:
                          <select value={customCase.material} onChange={e => setCustomCase(c => ({ ...c, material: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                            {caseMaterials.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        </label>
                        <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                          Case Shape:
                          <select value={customCase.shape} onChange={e => setCustomCase(c => ({ ...c, shape: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                            {caseShapes.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        </label>
                        <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                          Case Back:
                          <select value={customCase.back} onChange={e => setCustomCase(c => ({ ...c, back: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                            {caseBacks.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        </label>
                      </div>
                    )}
                  </>
                )}
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontWeight: 700, fontSize: 18, margin: '10px 0 5px 0', color: 'black' }}>BAND</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>BAND MATERIAL</span><span style={{ color: 'black', opacity: 1 }}>{customBand.material || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>BAND TYPE</span><span style={{ color: 'black', opacity: 1 }}>{customBand.type || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>BAND COLOR</span><span style={{ color: 'black', opacity: 1 }}>{customBand.color || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f3f3f3', borderRadius: 6, padding: '6px 16px', fontSize: 16, color: 'black', opacity: 1 }}>
                      <span style={{ color: 'black', opacity: 1 }}>BAND CLASP</span><span style={{ color: 'black', opacity: 1 }}>{customBand.clasp || '-'}</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setShowCustomize(v => !v)} style={{ marginTop: 14, marginBottom: showCustomize ? 10 : 0, padding: '8px 18px', borderRadius: 6, border: showCustomize ? '2.5px solid #534B52' : '1.5px solid #bbb', background: showCustomize ? '#ede6f7' : '#f7ecd7', color: '#222', fontWeight: 600, cursor: 'pointer', fontSize: 15, boxShadow: showCustomize ? '0 2px 8px #b9a7e6' : 'none' }}>Customize</button>
                {showCustomize && (
                  <div style={{ background: '#f8f6f2', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.07)', padding: '18px 20px', marginTop: 8, display: 'flex', flexDirection: 'column', gap: 18, border: '1.5px solid #e0d8c3' }}>
                    <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                      Band Material:
                      <select value={customBand.material} onChange={e => setCustomBand(b => ({ ...b, material: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        {bandMaterials.map(opt => (
                          <option key={opt} value={opt}>
                            {opt}{opt === customBand.material ? ' (recommended)' : ''}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                      Band Type:
                      <select value={customBand.type} onChange={e => setCustomBand(b => ({ ...b, type: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        {bandTypes.map(opt => (
                          <option key={opt} value={opt}>
                            {opt}{opt === customBand.type ? ' (recommended)' : ''}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                      Band Color:
                      <select value={customBand.color} onChange={e => setCustomBand(b => ({ ...b, color: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        {bandColors.map(opt => (
                          <option key={opt} value={opt}>
                            {opt}{opt === customBand.color ? ' (recommended)' : ''}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label style={{ fontWeight: 500, color: '#444', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
                      Band Clasp:
                      <select value={customBand.clasp} onChange={e => setCustomBand(b => ({ ...b, clasp: e.target.value }))} style={{ marginLeft: 0, padding: '7px 14px', borderRadius: 8, border: '1.5px solid #bbb', background: '#fff', color: '#222', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        {bandClasps.map(opt => (
                          <option key={opt} value={opt}>
                            {opt}{opt === customBand.clasp ? ' (recommended)' : ''}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                )}
              </div>
              <div style={{ margin: '24px 0 0 0' }}>
                <div style={{ fontWeight: 500, fontSize: 16, marginBottom: 8, color: 'black' }}>Select Quantity</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', padding: '8px 0', borderRadius: 8, justifyContent: 'center', width: 'fit-content', margin: '0 auto' }}>
                  <button className="reduce button" onClick={() => setQuantity(q => Math.max(1, q - 1))} style={{ width: 32, height: 32, fontSize: 18, borderRadius: 6, border: '1.5px solid #bbb', background: '#fff', color: 'black', cursor: 'pointer', fontWeight: 700, outline: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>-</button>
                  <div style={{ minWidth: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontWeight: 700, fontSize: 18, color: 'black', background: '#fff', border: '1.5px solid #bbb', borderRadius: 6 }}>
                    {quantity}
                  </div>
                  <button className="add button" onClick={() => setQuantity(q => Math.min(10, q + 1))} style={{ width: 32, height: 32, fontSize: 18, borderRadius: 6, border: '1.5px solid #bbb', background: '#fff', color: 'black', cursor: 'pointer', fontWeight: 700, outline: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                </div>
              </div>
              <div className="add-to-bag" style={{ color: 'white', backgroundColor: 'black', borderRadius: 8, marginTop: 18, cursor: 'pointer', textAlign: 'center', padding: 12, fontWeight: 600, fontSize: 18 }} onClick={() => setShowModal(true)}>
                Buy
              </div>
              {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                  <div style={{ background: 'white', padding: 0, borderRadius: 16, minWidth: 420, maxWidth: 600, textAlign: 'center', boxShadow: '0 2px 16px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', overflow: 'visible', border: 'none' }}>
                    {/* SVG X Close Icon */}
                    <button
                      onClick={() => setShowModal(false)}
                      aria-label="Close"
                      style={{
                        position: 'absolute',
                        top: 14,
                        right: 18,
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        zIndex: 10,
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="5" y1="5" x2="17" y2="17" stroke="#534B52" strokeWidth="2.5" strokeLinecap="round"/>
                        <line x1="17" y1="5" x2="5" y2="17" stroke="#534B52" strokeWidth="2.5" strokeLinecap="round"/>
                      </svg>
                    </button>
                    <div style={{ width: '100%', paddingTop: 24, paddingLeft: 32, paddingRight: 32, paddingBottom: 0 }}>
                      <img src={product.image} alt="watch" style={{ width: 140, height: 140, borderRadius: 16, objectFit: 'cover', background: '#f7ecd7', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', margin: '0 auto 18px auto', display: 'block' }} />
                      <div style={{ textAlign: 'left', flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 10, color: '#222', lineHeight: 1.3 }}>{product.name}</div>
                        <div style={{ color: '#444', fontSize: 14, marginBottom: 12, lineHeight: 1.4 }}>Item no. {product.id}</div>
                        <div style={{ fontSize: 15, marginBottom: 10, color: '#222', lineHeight: 1.4 }}><b>Quantity:</b> {quantity}</div>
                        <div style={{ fontSize: 15, marginBottom: 10, color: '#222', lineHeight: 1.4 }}><b>Case:</b> {customCase.size}mm, {customCase.material}, {customCase.shape}, {customCase.back}</div>
                        <div style={{ fontSize: 15, marginBottom: 14, color: '#222', lineHeight: 1.4 }}><b>Band:</b> {customBand.material}, {customBand.type}, {customBand.color}, {customBand.clasp}</div>
                        <div style={{ color: 'red', fontWeight: 700, fontSize: 22, marginTop: 10, marginBottom: 18, lineHeight: 1.3 }}>Total: Rs.{(product.price * quantity).toLocaleString()}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'row', gap: 24, justifyContent: 'center', width: '100%', marginBottom: 24 }}>
                      {!showOnlinePaymentOptions ? (
                        <>
                          <button style={{ flex: 1, padding: '14px 0', borderRadius: 8, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 17, cursor: 'pointer', margin: '0 16px', transition: 'background 0.2s' }} onClick={() => handleOrderClick('Cash on Delivery')}>
                            Cash on Delivery
                          </button>
                          <button style={{ flex: 1, padding: '14px 0', borderRadius: 8, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 17, cursor: 'pointer', margin: '0 16px', transition: 'background 0.2s' }} onClick={handleOnlinePaymentClick}>
                            Online Payment
                          </button>
                        </>
                      ) : (
                        <>
                          <button style={{ flex: 1, padding: '14px 0', borderRadius: 8, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 17, cursor: 'pointer', margin: '0 16px', transition: 'background 0.2s' }} onClick={() => handleOrderClick('Credit Card')}>
                            Credit Card
                          </button>
                          <button style={{ flex: 1, padding: '14px 0', borderRadius: 8, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 17, cursor: 'pointer', margin: '0 16px', transition: 'background 0.2s' }} onClick={() => handleOrderClick('E-sewa')}>
                            E-sewa
                          </button>
                          <button style={{ flex: 1, padding: '14px 0', borderRadius: 8, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 17, cursor: 'pointer', margin: '0 16px', transition: 'background 0.2s' }} onClick={() => handleOrderClick('Khalti')}>
                            Khalti
                          </button>
                          <button style={{ flex: 1, padding: '14px 0', borderRadius: 8, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 17, cursor: 'pointer', margin: '0 16px', transition: 'background 0.2s' }} onClick={() => handleOrderClick('Banking')}>
                            Banking
                          </button>
                        </>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 24 }}>
                      {showOnlinePaymentOptions && (
                        <button onClick={handleBackToPaymentOptions} style={{ padding: '8px 16px', borderRadius: 6, background: '#6c757d', color: 'white', border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                          ← Back
                        </button>
                      )}
                      <button onClick={() => { setShowModal(false); setShowOnlinePaymentOptions(false); }} style={{ padding: '8px 32px', borderRadius: 6, background: '#534B52', color: 'white', border: 'none', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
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
      {popup && (
        <div className="error-message" style={{
          position: 'fixed', top: 40, left: '50%', transform: 'translateX(-50%)', zIndex: 2000,
          background: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb', borderRadius: '6px',
          padding: '12px 32px', fontWeight: 600, fontSize: '16px', textAlign: 'center',
        }}>{popup}</div>
      )}
      {showAddressForm && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100vw', 
          height: '100vh', 
          background: 'rgba(0,0,0,0.5)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          zIndex: 2000 
        }}>
          <div style={{ 
            background: 'white', 
            borderRadius: '20px', 
            minWidth: '400px', 
            maxWidth: '500px', 
            width: '90%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)', 
            position: 'relative'
          }}>
            {/* Close Button */}
            <button 
              onClick={() => setShowAddressForm(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#666',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f0f0f0'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              ×
            </button>
            
            <form onSubmit={handleAddressSubmit} style={{ 
              padding: '40px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '20px' 
            }}>
              {/* Header */}
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <h2 style={{ 
                  color: '#534B52', 
                  marginBottom: '8px', 
                  fontSize: '28px',
                  fontWeight: 'bold',
                  fontFamily: 'Georgia, Times New Roman, Times, serif'
                }}>
                  Shipping Address
                </h2>
                <p style={{ 
                  color: '#666', 
                  fontSize: '16px',
                  margin: 0
                }}>
                  Please provide your delivery details
                </p>
              </div>

              {/* Form Fields */}
              <div style={{ display: 'grid', gap: '16px' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: '#534B52', 
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Street Address *
                  </label>
                  <input 
                    name="street" 
                    value={address.street} 
                    onChange={handleAddressChange} 
                    placeholder="Enter your street address" 
                    required 
                    style={{ 
                      width: '100%',
                      padding: '14px 16px', 
                      borderRadius: '12px', 
                      border: '2px solid #e1e1e1',
                      fontSize: '16px',
                      transition: 'border-color 0.3s, box-shadow 0.3s',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#b57651';
                      e.target.style.boxShadow = '0 0 0 3px rgba(181, 118, 81, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e1e1e1';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      color: '#534B52', 
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      City *
                    </label>
                    <input 
                      name="city" 
                      value={address.city} 
                      onChange={handleAddressChange} 
                      placeholder="City" 
                      required 
                      style={{ 
                        width: '100%',
                        padding: '14px 16px', 
                        borderRadius: '12px', 
                        border: '2px solid #e1e1e1',
                        fontSize: '16px',
                        transition: 'border-color 0.3s, box-shadow 0.3s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#b57651';
                        e.target.style.boxShadow = '0 0 0 3px rgba(181, 118, 81, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e1e1e1';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      color: '#534B52', 
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      State/Province *
                    </label>
                    <input 
                      name="state" 
                      value={address.state} 
                      onChange={handleAddressChange} 
                      placeholder="State" 
                      required 
                      style={{ 
                        width: '100%',
                        padding: '14px 16px', 
                        borderRadius: '12px', 
                        border: '2px solid #e1e1e1',
                        fontSize: '16px',
                        transition: 'border-color 0.3s, box-shadow 0.3s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#b57651';
                        e.target.style.boxShadow = '0 0 0 3px rgba(181, 118, 81, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e1e1e1';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      color: '#534B52', 
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Zip/Postal Code *
                    </label>
                    <input 
                      name="zipCode" 
                      value={address.zipCode} 
                      onChange={handleAddressChange} 
                      placeholder="Zip Code" 
                      required 
                      style={{ 
                        width: '100%',
                        padding: '14px 16px', 
                        borderRadius: '12px', 
                        border: '2px solid #e1e1e1',
                        fontSize: '16px',
                        transition: 'border-color 0.3s, box-shadow 0.3s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#b57651';
                        e.target.style.boxShadow = '0 0 0 3px rgba(181, 118, 81, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e1e1e1';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      color: '#534B52', 
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      Country *
                    </label>
                    <input 
                      name="country" 
                      value={address.country} 
                      onChange={handleAddressChange} 
                      placeholder="Country" 
                      required 
                      style={{ 
                        width: '100%',
                        padding: '14px 16px', 
                        borderRadius: '12px', 
                        border: '2px solid #e1e1e1',
                        fontSize: '16px',
                        transition: 'border-color 0.3s, box-shadow 0.3s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#b57651';
                        e.target.style.boxShadow = '0 0 0 3px rgba(181, 118, 81, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e1e1e1';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: '#534B52', 
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    Phone Number *
                  </label>
                  <input 
                    name="phone" 
                    value={address.phone} 
                    onChange={handleAddressChange} 
                    placeholder="Enter your phone number" 
                    required 
                    type="tel"
                    style={{ 
                      width: '100%',
                      padding: '14px 16px', 
                      borderRadius: '12px', 
                      border: '2px solid #e1e1e1',
                      fontSize: '16px',
                      transition: 'border-color 0.3s, box-shadow 0.3s',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#b57651';
                      e.target.style.boxShadow = '0 0 0 3px rgba(181, 118, 81, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#e1e1e1';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div style={{ 
                display: 'flex', 
                gap: '16px', 
                marginTop: '20px' 
              }}>
                <button 
                  type="button" 
                  onClick={() => setShowAddressForm(false)}
                  style={{ 
                    flex: 1,
                    padding: '14px 24px',
                    borderRadius: '12px',
                    background: '#f8f9fa',
                    color: '#534B52',
                    border: '2px solid #e1e1e1',
                    fontWeight: '600',
                    fontSize: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#e9ecef';
                    e.target.style.borderColor = '#b57651';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#f8f9fa';
                    e.target.style.borderColor = '#e1e1e1';
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{ 
                    flex: 1,
                    padding: '14px 24px',
                    borderRadius: '12px',
                    background: '#b57651',
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#a06541';
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = '0 4px 12px rgba(181, 118, 81, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#b57651';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Submit Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetail; 