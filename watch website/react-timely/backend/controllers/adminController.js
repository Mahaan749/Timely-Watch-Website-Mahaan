const { User, Order, Feedback, OrderItem, Product, LoginEvent, RegisterEvent } = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await User.findOne({ 
      where: { 
        email: email, 
        role: 'admin' 
      } 
    });
    
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: admin.id, role: admin.role }, 
      process.env.JWT_SECRET || 'your-secret-key', 
      { expiresIn: '1d' }
    );
    
    res.json({ 
      token, 
      admin: { 
        id: admin.id, 
        email: admin.email, 
        role: admin.role 
      } 
    });
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['email', 'username', 'name', 'phone']
        },
        {
          model: OrderItem,
          as: 'orderItems',
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['name', 'price', 'image']
            }
          ]
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    console.log('Raw orders data:', JSON.stringify(orders, null, 2));
    
    // Transform the data to match the expected format
    const transformedOrders = orders.map(order => {
      const transformedOrder = {
        _id: order.id,
        user: order.user,
        products: order.orderItems.map(item => ({
          product: item.product,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: order.totalAmount,
        status: order.status,
        orderDate: order.orderDate,
        createdAt: order.createdAt,
        paymentMethod: order.paymentMethod,
        shippingAddress: {
          street: order.shipping_street,
          city: order.shipping_city,
          state: order.shipping_state,
          postalCode: order.shipping_zip_code,
          country: order.shipping_country,
          phone: order.shipping_phone
        }
      };
      
      console.log('Transformed order:', JSON.stringify(transformedOrder, null, 2));
      return transformedOrder;
    });
    
    res.json(transformedOrders);
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    
    // Transform the data to match the expected format
    const transformedUsers = users.map(user => ({
      _id: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt
    }));
    
    res.json(transformedUsers);
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Feedback.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['email', 'username', 'name', 'phone']
        },
        {
          model: Product,
          as: 'product',
          attributes: ['name']
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    // Transform the data to match the expected format
    const transformedReviews = reviews.map(review => ({
      _id: review.id,
      user: review.user,
      product: review.product,
      rating: review.rating,
      comment: review.comment,
      text: review.comment, // Add text field for compatibility
      type: review.type,
      createdAt: review.createdAt
    }));
    
    res.json(transformedReviews);
  } catch (err) {
    console.error('Get reviews error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllLoginEvents = async (req, res) => {
  try {
    const loginEvents = await LoginEvent.findAll({
      order: [['loginTime', 'DESC']]
    });
    
    // Transform the data to match the expected format
    const transformedLoginEvents = loginEvents.map(event => ({
      _id: event.id,
      user: {
        email: event.email,
        username: event.username
      },
      loginTime: event.loginTime,
      ipAddress: event.ipAddress,
      userAgent: event.userAgent,
      success: event.success,
      createdAt: event.createdAt
    }));
    
    res.json(transformedLoginEvents);
  } catch (err) {
    console.error('Get login events error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllRegisterEvents = async (req, res) => {
  try {
    const registerEvents = await RegisterEvent.findAll({
      order: [['registerTime', 'DESC']]
    });
    
    // Transform the data to match the expected format
    const transformedRegisterEvents = registerEvents.map(event => ({
      _id: event.id,
      user: {
        email: event.email,
        username: event.username
      },
      registerTime: event.registerTime,
      ipAddress: event.ipAddress,
      userAgent: event.userAgent,
      success: event.success,
      createdAt: event.createdAt
    }));
    
    res.json(transformedRegisterEvents);
  } catch (err) {
    console.error('Get register events error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}; 