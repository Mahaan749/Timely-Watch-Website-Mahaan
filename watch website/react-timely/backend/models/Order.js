const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'total_amount'
  },
  shippingStreet: {
    type: DataTypes.STRING,
    field: 'shipping_street'
  },
  shippingCity: {
    type: DataTypes.STRING,
    field: 'shipping_city'
  },
  shippingState: {
    type: DataTypes.STRING,
    field: 'shipping_state'
  },
  shippingZipCode: {
    type: DataTypes.STRING,
    field: 'shipping_zip_code'
  },
  shippingCountry: {
    type: DataTypes.STRING,
    field: 'shipping_country'
  },
  shippingPhone: {
    type: DataTypes.STRING,
    field: 'shipping_phone'
  },
  paymentMethod: {
    type: DataTypes.ENUM('Cash on Delivery', 'Credit Card', 'PayPal', 'E-sewa', 'Khalti', 'Banking'),
    allowNull: false,
    field: 'payment_method'
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'),
    defaultValue: 'Pending'
  },
  orderDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'order_date'
  }
}, {
  timestamps: true,
  getterMethods: {
    shippingAddress() {
      return {
        street: this.shippingStreet,
        city: this.shippingCity,
        state: this.shippingState,
        zipCode: this.shippingZipCode,
        country: this.shippingCountry,
        phone: this.shippingPhone
      };
    }
  },
  setterMethods: {
    shippingAddress(value) {
      if (value) {
        this.shippingStreet = value.street;
        this.shippingCity = value.city;
        this.shippingState = value.state;
        this.shippingZipCode = value.zipCode;
        this.shippingCountry = value.country;
        this.shippingPhone = value.phone;
      }
    }
  }
});

module.exports = Order; 