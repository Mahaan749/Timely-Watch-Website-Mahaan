const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Feedback = require('./Feedback');
const LoginEvent = require('./LoginEvent');
const RegisterEvent = require('./RegisterEvent');

// Define associations
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'orderItems' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

User.hasMany(Feedback, { foreignKey: 'userId', as: 'feedbacks' });
Feedback.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Product.hasMany(Feedback, { foreignKey: 'productId', as: 'feedbacks' });
Feedback.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Login events associations
User.hasMany(LoginEvent, { foreignKey: 'userId', as: 'loginEvents' });
LoginEvent.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Register events associations
User.hasMany(RegisterEvent, { foreignKey: 'userId', as: 'registerEvents' });
RegisterEvent.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  User,
  Product,
  Order,
  OrderItem,
  Feedback,
  LoginEvent,
  RegisterEvent
}; 