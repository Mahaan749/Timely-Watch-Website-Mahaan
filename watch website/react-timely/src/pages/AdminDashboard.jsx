import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const NAV_ITEMS = [
  { key: 'orders', label: 'Orders', icon: '/icons_images/product.png' },
  { key: 'users', label: 'Users', icon: '/icons_images/research.png' },
  { key: 'reviews', label: 'Reviews', icon: '/icons_images/review.png' },
  { key: 'logins', label: 'Logins', icon: '/icons_images/signin.png' },
  { key: 'registers', label: 'Registers', icon: '/icons_images/signin.png' },
  { key: 'website', label: 'Website', icon: '/icons_images/home.png', link: '/' },
];

const AdminDashboard = () => {
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [logins, setLogins] = useState([]);
  const [registers, setRegisters] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token || token === '' || token === 'null' || token === 'undefined') {
      navigate('/admin/login');
    } else {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token || token === '' || token === 'null' || token === 'undefined') return;
    setError('');
    if (tab === 'orders') {
      fetch('http://localhost:5000/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => Array.isArray(data) ? setOrders(data) : setOrders([]))
        .catch(() => setError('Failed to load orders (backend may be down or token invalid)'));
    } else if (tab === 'users') {
      fetch('http://localhost:5000/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          console.log('Users response status:', res.status);
          return res.json();
        })
        .then(data => {
          console.log('Users data received:', data);
          Array.isArray(data) ? setUsers(data) : setUsers([]);
        })
        .catch((error) => {
          console.error('Users fetch error:', error);
          setError('Failed to load users (backend may be down or token invalid)');
        });
                   } else if (tab === 'reviews') {
        // Note: Make sure your backend API populates the user data in reviews
        // The backend should use something like: Review.find().populate('user', 'username email name')
        // Also ensure that when creating new reviews, the user_id is being saved to the database
        fetch('http://localhost:5000/api/admin/reviews', {
         headers: { Authorization: `Bearer ${token}` }
       })
        .then(res => {
          console.log('Reviews response status:', res.status);
          return res.json();
        })
                 .then(data => {
           console.log('Reviews data received:', data);
           if (Array.isArray(data) && data.length > 0) {
             console.log('First review structure:', data[0]);
             console.log('User data in first review:', data[0].user);
           }
           Array.isArray(data) ? setReviews(data) : setReviews([]);
         })
        .catch((error) => {
          console.error('Reviews fetch error:', error);
          setError('Failed to load reviews (backend may be down or token invalid)');
        });
    } else if (tab === 'logins') {
      fetch('http://localhost:5000/api/admin/logins', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => Array.isArray(data) ? setLogins(data) : setLogins([]))
        .catch(() => setError('Failed to load login events (backend may be down or token invalid)'));
    } else if (tab === 'registers') {
      fetch('http://localhost:5000/api/admin/registers', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => Array.isArray(data) ? setRegisters(data) : setRegisters([]))
        .catch(() => setError('Failed to load register events (backend may be down or token invalid)'));
    }
  }, [tab]);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminToken');
    navigate('/');
  };

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const closeOrderModal = () => {
    setShowOrderModal(false);
    setSelectedOrder(null);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgb(252, 245, 235)' }}>
        <div style={{ fontSize: 22, color: '#534B52', fontWeight: 600 }}>Checking admin session...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'rgb(252, 245, 235)', display: 'flex', flexDirection: 'column' }}>
      <header>
        <div id="navBar" style={{ height: '55px', background: '#F1F0EA' }}>
          <div className="container">
            <div className="logo logo-flex">
              <img src="/icons_images/hourglass.png" alt="hourglass-icon" className="hourglass-icon" />
              <Link to="/" className="logo-second size">TIMELY</Link>
              <p className="trademark">&trade;</p>
            </div>
            {NAV_ITEMS.map((item) =>
              item.link ? (
                <div key={item.key} className={item.key + ' logo-flex'}>
                  <img src={item.icon} alt={item.label + '-icon'} className="icons" />
                  <Link 
                    to={item.link} 
                    className="navbar-content size"
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer', 
                      textDecoration: 'none', 
                      display: 'inline-block', 
                      padding: 0,
                      font: 'inherit',
                      margin: 0,
                      fontWeight: '500'
                    }}
                  >
                    {item.label}
                  </Link>
                </div>
              ) : (
                <div key={item.key} className={item.key + ' logo-flex'}>
                  <img src={item.icon} alt={item.label + '-icon'} className="icons" />
                  <button
                    onClick={() => setTab(item.key)}
                    className={`navbar-content size${tab === item.key ? ' active' : ''}`}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer',
                      textDecoration: 'none',
                      display: 'inline-block',
                      padding: 0,
                      font: 'inherit',
                      margin: 0,
                      fontWeight: tab === item.key ? '600' : '500'
                    }}
                  >
                    {item.label}
                  </button>
                </div>
              )
            )}
            <div className="login logo-flex">
              <button
                onClick={logout}
                className="navbar-content size"
                style={{ background: '#534B52', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 24px', fontWeight: 600, fontSize: 16, marginLeft: 12, cursor: 'pointer' }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
        <div className="under-div"></div>
      </header>
      <div className="panel">
        <h4>Admin Dashboard</h4>
        <p>Timely</p>
      </div>
      <main style={{ maxWidth: 1200, width: '100%', minHeight: 570, margin: '40px auto 40px auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24 }}>
        <nav style={{ margin: '24px 0', display: 'none' }}>{/* Old tab nav hidden, now in header */}</nav>
        {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
        
        {tab === 'orders' && (
          <div>
            <h3 style={{ color: '#534B52', marginBottom: '24px', fontFamily: 'Georgia, Times New Roman, Times, serif' }}>All Orders</h3>
            {(!orders || orders.length === 0) ? (
              <p style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No orders found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <thead>
                    <tr style={{ background: '#534B52', color: 'white' }}>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>User Email</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Status</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Products</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Total Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order, index) => (
                      <tr 
                        key={order._id || Math.random()} 
                        style={{ 
                          background: index % 2 === 0 ? '#f8f9fa' : 'white',
                          borderBottom: '1px solid #e9ecef',
                          cursor: 'pointer',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.parentElement.style.backgroundColor = '#e9ecef'}
                        onMouseLeave={(e) => e.target.parentElement.style.backgroundColor = index % 2 === 0 ? '#f8f9fa' : 'white'}
                        onClick={() => handleOrderClick(order)}
                      >
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {order.user && order.user.email ? order.user.email : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px' }}>
                          <span style={{ 
                            padding: '4px 12px', 
                            borderRadius: '20px', 
                            fontSize: '12px', 
                            fontWeight: 'bold',
                            background: order.status === 'completed' ? '#d4edda' : order.status === 'pending' ? '#fff3cd' : '#f8d7da',
                            color: order.status === 'completed' ? '#155724' : order.status === 'pending' ? '#856404' : '#721c24'
                          }}>
                            {order.status || 'N/A'}
                          </span>
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', maxWidth: '300px', color: '#333' }}>
                          {Array.isArray(order.products) ? order.products.map(p => p.product && p.product.name ? p.product.name : 'N/A').join(', ') : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', fontWeight: 'bold', color: '#28a745' }}>
                          Rs.{order.totalAmount ? order.totalAmount.toLocaleString() : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        
        {tab === 'users' && (
          <div>
            <h3 style={{ color: '#534B52', marginBottom: '24px', fontFamily: 'Georgia, Times New Roman, Times, serif' }}>All Users</h3>
            {(!users || users.length === 0) ? (
              <p style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No users found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <thead>
                    <tr style={{ background: '#534B52', color: 'white' }}>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Email</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Role</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr key={user._id || Math.random()} style={{ 
                        background: index % 2 === 0 ? '#f8f9fa' : 'white',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {user.email || 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px' }}>
                          <span style={{ 
                            padding: '4px 12px', 
                            borderRadius: '20px', 
                            fontSize: '12px', 
                            fontWeight: 'bold',
                            background: user.role === 'admin' ? '#d1ecf1' : '#e2e3e5',
                            color: user.role === 'admin' ? '#0c5460' : '#383d41'
                          }}>
                            {user.role || 'N/A'}
                          </span>
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px' }}>
                          <span style={{ 
                            padding: '4px 12px', 
                            borderRadius: '20px', 
                            fontSize: '12px', 
                            fontWeight: 'bold',
                            background: '#d4edda',
                            color: '#155724'
                          }}>
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        
        {tab === 'reviews' && (
          <div>
            <h3 style={{ color: '#534B52', marginBottom: '24px', fontFamily: 'Georgia, Times New Roman, Times, serif' }}>All Reviews</h3>
            {(!reviews || reviews.length === 0) ? (
              <p style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No reviews found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                     <thead>
                     <tr style={{ background: '#534B52', color: 'white' }}>
                       <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>User Name</th>
                       <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Rating</th>
                       <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Review</th>
                     </tr>
                   </thead>
                   <tbody>
                     {reviews.map((r, index) => (
                       <tr key={r._id || Math.random()} style={{ 
                         background: index % 2 === 0 ? '#f8f9fa' : 'white',
                         borderBottom: '1px solid #e9ecef'
                       }}>
                                                   <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                            {(() => {
                              // Log the review structure for debugging
                              console.log('Review data:', r);
                              console.log('User data in review:', r.user);
                              
                              if (r.user) {
                                // Try different possible user name fields
                                if (r.user.username) return r.user.username;
                                if (r.user.name) return r.user.name;
                                if (r.user.firstName && r.user.lastName) return `${r.user.firstName} ${r.user.lastName}`;
                                if (r.user.firstName) return r.user.firstName;
                                if (r.user.email) return r.user.email;
                              }
                              
                              // If no user object, try to get username from the review itself
                              if (r.username) return r.username;
                              if (r.userName) return r.userName;
                              if (r.user_name) return r.user_name;
                              
                              // For existing reviews without user data, show "Anonymous User"
                              if (r.user_id === null || r.user_id === undefined) {
                                return 'Anonymous User';
                              }
                              
                              return 'N/A';
                            })()}
                          </td>
                         <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                             {[1, 2, 3, 4, 5].map((star) => (
                               <span
                                 key={star}
                                 style={{
                                   color: star <= (r.rating || 0) ? '#FFD700' : '#ddd',
                                   fontSize: '18px',
                                   fontWeight: 'bold'
                                 }}
                               >
                                 ★
                               </span>
                             ))}
                             <span style={{ marginLeft: '8px', fontSize: '12px', color: '#666' }}>
                               ({r.rating || 0}/5)
                             </span>
                           </div>
                         </td>
                         <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', maxWidth: '400px' }}>
                           <div style={{ 
                             background: '#f8f9fa', 
                             padding: '12px', 
                             borderRadius: '8px', 
                             borderLeft: '4px solid #534B52',
                             fontStyle: 'italic',
                             color: '#333'
                           }}>
                             {r.text || r.comment || 'N/A'}
                           </div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        
        {tab === 'logins' && (
          <div>
            <h3 style={{ color: '#534B52', marginBottom: '24px', fontFamily: 'Georgia, Times New Roman, Times, serif' }}>All Login Events</h3>
            {(!logins || logins.length === 0) ? (
              <p style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No login events found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <thead>
                    <tr style={{ background: '#534B52', color: 'white' }}>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Username</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Email</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Time</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Status</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>IP Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logins.map((login, index) => (
                      <tr key={login._id || Math.random()} style={{ 
                        background: index % 2 === 0 ? '#f8f9fa' : 'white',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {login.user && login.user.username ? login.user.username : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {login.user && login.user.email ? login.user.email : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {login.loginTime ? new Date(login.loginTime).toLocaleString() : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px' }}>
                          <span style={{ 
                            padding: '4px 12px', 
                            borderRadius: '20px', 
                            fontSize: '12px', 
                            fontWeight: 'bold',
                            background: login.success ? '#d4edda' : '#f8d7da',
                            color: login.success ? '#155724' : '#721c24'
                          }}>
                            {login.success ? 'Success' : 'Failed'}
                          </span>
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '14px', color: '#333' }}>
                          {login.ipAddress || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        
        {tab === 'registers' && (
          <div>
            <h3 style={{ color: '#534B52', marginBottom: '24px', fontFamily: 'Georgia, Times New Roman, Times, serif' }}>All Register Events</h3>
            {(!registers || registers.length === 0) ? (
              <p style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No register events found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <thead>
                    <tr style={{ background: '#534B52', color: 'white' }}>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Username</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Email</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Time</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>Status</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontFamily: 'Georgia, Times New Roman, Times, serif', fontSize: '16px' }}>IP Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registers.map((register, index) => (
                      <tr key={register._id || Math.random()} style={{ 
                        background: index % 2 === 0 ? '#f8f9fa' : 'white',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {register.user && register.user.username ? register.user.username : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {register.user && register.user.email ? register.user.email : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px', color: '#333' }}>
                          {register.registerTime ? new Date(register.registerTime).toLocaleString() : 'N/A'}
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif', fontSize: '14px' }}>
                          <span style={{ 
                            padding: '4px 12px', 
                            borderRadius: '20px', 
                            fontSize: '12px', 
                            fontWeight: 'bold',
                            background: register.success ? '#d4edda' : '#f8d7da',
                            color: register.success ? '#155724' : '#721c24'
                          }}>
                            {register.success ? 'Success' : 'Failed'}
                          </span>
                        </td>
                        <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '14px', color: '#333' }}>
                          {register.ipAddress || 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Order Details Modal */}
      {showOrderModal && selectedOrder && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto',
            position: 'relative',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
          }}>
            {/* Close Button */}
            <button
              onClick={closeOrderModal}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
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

            {/* Modal Content */}
            <div>
              <h2 style={{ 
                color: '#534B52', 
                marginBottom: '24px', 
                fontFamily: 'Georgia, Times New Roman, Times, serif',
                fontSize: '24px',
                borderBottom: '2px solid #534B52',
                paddingBottom: '12px'
              }}>
                Order Details
              </h2>

              <div style={{ display: 'grid', gap: '20px' }}>
                {/* Order Status */}
                <div>
                  <h3 style={{ color: '#534B52', marginBottom: '8px', fontSize: '16px', fontWeight: 'bold' }}>Order Status</h3>
                  <span style={{ 
                    padding: '6px 16px', 
                    borderRadius: '20px', 
                    fontSize: '14px', 
                    fontWeight: 'bold',
                    background: selectedOrder.status === 'completed' ? '#d4edda' : selectedOrder.status === 'pending' ? '#fff3cd' : '#f8d7da',
                    color: selectedOrder.status === 'completed' ? '#155724' : selectedOrder.status === 'pending' ? '#856404' : '#721c24'
                  }}>
                    {selectedOrder.status || 'N/A'}
                  </span>
                </div>

                {/* Customer Information */}
                <div>
                  <h3 style={{ color: '#534B52', marginBottom: '8px', fontSize: '16px', fontWeight: 'bold' }}>Customer Information</h3>
                  <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                    <p style={{ margin: '4px 0', color: '#333' }}>
                      <strong>Email:</strong> {selectedOrder.user && selectedOrder.user.email ? selectedOrder.user.email : 'N/A'}
                    </p>
                    <p style={{ margin: '4px 0', color: '#333' }}>
                      <strong>Name:</strong> {selectedOrder.user && selectedOrder.user.name ? selectedOrder.user.name : 'N/A'}
                    </p>
                    <p style={{ margin: '4px 0', color: '#333' }}>
                      <strong>Phone:</strong> {selectedOrder.user && selectedOrder.user.phone ? selectedOrder.user.phone : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <h3 style={{ color: '#534B52', marginBottom: '8px', fontSize: '16px', fontWeight: 'bold' }}>Shipping Address</h3>
                  <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                    {selectedOrder.shippingAddress ? (
                      <>
                        <p style={{ margin: '4px 0', color: '#333' }}>
                          <strong>Street:</strong> {selectedOrder.shippingAddress.street || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', color: '#333' }}>
                          <strong>City:</strong> {selectedOrder.shippingAddress.city || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', color: '#333' }}>
                          <strong>State:</strong> {selectedOrder.shippingAddress.state || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', color: '#333' }}>
                          <strong>Postal Code:</strong> {selectedOrder.shippingAddress.postalCode || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', color: '#333' }}>
                          <strong>Country:</strong> {selectedOrder.shippingAddress.country || 'N/A'}
                        </p>
                        <p style={{ margin: '4px 0', color: '#333' }}>
                          <strong>Phone:</strong> {selectedOrder.shippingAddress.phone || 'N/A'}
                        </p>
                      </>
                    ) : (
                      <p style={{ color: '#666', fontStyle: 'italic' }}>No shipping address available</p>
                    )}
                  </div>
                </div>

                {/* Products */}
                <div>
                  <h3 style={{ color: '#534B52', marginBottom: '8px', fontSize: '16px', fontWeight: 'bold' }}>Products</h3>
                  <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                    {Array.isArray(selectedOrder.products) && selectedOrder.products.length > 0 ? (
                      selectedOrder.products.map((item, index) => (
                        <div key={index} style={{ 
                          borderBottom: index < selectedOrder.products.length - 1 ? '1px solid #e9ecef' : 'none',
                          paddingBottom: index < selectedOrder.products.length - 1 ? '12px' : '0',
                          marginBottom: index < selectedOrder.products.length - 1 ? '12px' : '0'
                        }}>
                          <p style={{ margin: '4px 0', color: '#333', fontWeight: 'bold' }}>
                            {item.product && item.product.name ? item.product.name : 'N/A'}
                          </p>
                          <p style={{ margin: '4px 0', color: '#666', fontSize: '14px' }}>
                            Quantity: {item.quantity || 1}
                          </p>
                          <p style={{ margin: '4px 0', color: '#28a745', fontWeight: 'bold' }}>
                            Price: Rs.{item.product && item.product.price ? item.product.price.toLocaleString() : 'N/A'}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p style={{ color: '#666', fontStyle: 'italic' }}>No products available</p>
                    )}
                  </div>
                </div>

                {/* Order Summary */}
                <div>
                  <h3 style={{ color: '#534B52', marginBottom: '8px', fontSize: '16px', fontWeight: 'bold' }}>Order Summary</h3>
                  <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                    <p style={{ margin: '4px 0', color: '#333' }}>
                      <strong>Order Date:</strong> {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : 'N/A'}
                    </p>
                    <p style={{ margin: '4px 0', color: '#333' }}>
                      <strong>Order ID:</strong> {selectedOrder._id || 'N/A'}
                    </p>
                    <p style={{ margin: '4px 0', color: '#333' }}>
                      <strong>Payment Method:</strong> {selectedOrder.paymentMethod || 'N/A'}
                    </p>
                    <p style={{ margin: '4px 0', color: '#28a745', fontWeight: 'bold', fontSize: '18px' }}>
                      <strong>Total Amount:</strong> Rs.{selectedOrder.totalAmount ? selectedOrder.totalAmount.toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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

export default AdminDashboard; 