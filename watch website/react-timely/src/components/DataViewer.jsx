import React, { useState, useEffect } from 'react';

const DataViewer = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('users');

  const fetchData = async (endpoint, setter) => {
    try {
      const response = await fetch(`http://localhost:5000/api/${endpoint}`);
      const data = await response.json();
      setter(data);
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
    }
  };

  const fetchProtectedData = async (endpoint, setter) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login first to view this data');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setter(data);
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await fetchData('users', setUsers);
    await fetchData('products', setProducts);
    await fetchProtectedData('orders/myorders', setOrders);
    await fetchData('feedback', setFeedback);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const renderUsers = () => (
    <div>
      <h3>Registered Users ({users.length})</h3>
      {users.map((user, index) => (
        <div key={user._id || index} style={{ border: '1px solid #ddd', padding: 10, margin: 5, borderRadius: 5 }}>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );

  const renderProducts = () => (
    <div>
      <h3>Products ({products.length})</h3>
      {products.map((product, index) => (
                        <div key={product.id || index} style={{ border: '1px solid #ddd', padding: 10, margin: 5, borderRadius: 5 }}>
          <p><strong>Name:</strong> {product.name}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <p><strong>Style:</strong> {product.style}</p>
          <p><strong>Color:</strong> {product.color}</p>
        </div>
      ))}
    </div>
  );

  const renderOrders = () => (
    <div>
      <h3>Orders ({orders.length})</h3>
      {orders.map((order, index) => (
        <div key={order._id || index} style={{ border: '1px solid #ddd', padding: 10, margin: 5, borderRadius: 5 }}>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
          <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );

  const renderFeedback = () => (
    <div>
      <h3>Feedback ({feedback.length})</h3>
      {feedback.map((item, index) => (
        <div key={item._id || index} style={{ border: '1px solid #ddd', padding: 10, margin: 5, borderRadius: 5 }}>
          <p><strong>Rating:</strong> {'★'.repeat(item.rating)}</p>
          <p><strong>Comment:</strong> {item.comment}</p>
          <p><strong>Date:</strong> {new Date(item.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: '0 auto' }}>
      <h2>Data Viewer - Check if your data is being stored</h2>
      
      <div style={{ marginBottom: 20 }}>
        <button onClick={loadData} disabled={loading} style={{ marginRight: 10 }}>
          {loading ? 'Loading...' : 'Refresh Data'}
        </button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <button 
          onClick={() => setActiveTab('users')} 
          style={{ 
            marginRight: 10, 
            padding: '8px 16px',
            backgroundColor: activeTab === 'users' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'users' ? 'white' : 'black',
            border: '1px solid #ddd',
            borderRadius: 4
          }}
        >
          Users
        </button>
        <button 
          onClick={() => setActiveTab('products')} 
          style={{ 
            marginRight: 10, 
            padding: '8px 16px',
            backgroundColor: activeTab === 'products' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'products' ? 'white' : 'black',
            border: '1px solid #ddd',
            borderRadius: 4
          }}
        >
          Products
        </button>
        <button 
          onClick={() => setActiveTab('orders')} 
          style={{ 
            marginRight: 10, 
            padding: '8px 16px',
            backgroundColor: activeTab === 'orders' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'orders' ? 'white' : 'black',
            border: '1px solid #ddd',
            borderRadius: 4
          }}
        >
          Orders
        </button>
        <button 
          onClick={() => setActiveTab('feedback')} 
          style={{ 
            padding: '8px 16px',
            backgroundColor: activeTab === 'feedback' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'feedback' ? 'white' : 'black',
            border: '1px solid #ddd',
            borderRadius: 4
          }}
        >
          Feedback
        </button>
      </div>

      <div>
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'feedback' && renderFeedback()}
      </div>
    </div>
  );
};

export default DataViewer; 