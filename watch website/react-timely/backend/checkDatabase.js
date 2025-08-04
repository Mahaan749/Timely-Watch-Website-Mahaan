const { sequelize } = require('./config/db');
const { Order, Product, User, OrderItem } = require('./models');

async function checkDatabase() {
  try {
    console.log('=== Database Check ===');
    
    // Check if tables exist
    const tables = await sequelize.showAllSchemas();
    console.log('Available tables:', tables);
    
    // Check Orders table structure
    const orderAttributes = Order.getTableName();
    console.log('Order table name:', orderAttributes);
    
    // Check Orders table columns
    const [results] = await sequelize.query('DESCRIBE Orders');
    console.log('\n=== Orders Table Structure ===');
    results.forEach(column => {
      console.log(`${column.Field}: ${column.Type} ${column.Null === 'YES' ? 'NULL' : 'NOT NULL'}`);
    });
    
    // Check sample orders
    const orders = await Order.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['email', 'username']
        },
        {
          model: OrderItem,
          as: 'orderItems',
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['name', 'price']
            }
          ]
        }
      ],
      limit: 3
    });
    
    console.log('\n=== Sample Orders ===');
    orders.forEach((order, index) => {
      console.log(`\nOrder ${index + 1}:`);
      console.log('ID:', order.id);
      console.log('User:', order.user ? order.user.email : 'No user');
      console.log('Total Amount:', order.totalAmount);
      console.log('Status:', order.status);
      console.log('Payment Method:', order.paymentMethod);
      console.log('Shipping Street:', order.shippingStreet);
      console.log('Shipping City:', order.shippingCity);
      console.log('Shipping State:', order.shippingState);
      console.log('Shipping Zip:', order.shippingZipCode);
      console.log('Shipping Country:', order.shippingCountry);
      console.log('Shipping Phone:', order.shippingPhone);
      console.log('Products:', order.orderItems.map(item => ({
        name: item.product?.name,
        price: item.product?.price,
        quantity: item.quantity
      })));
    });
    
    // Check Products
    const products = await Product.findAll({ limit: 3 });
    console.log('\n=== Sample Products ===');
    products.forEach((product, index) => {
      console.log(`\nProduct ${index + 1}:`);
      console.log('ID:', product.id);
      console.log('Name:', product.name);
      console.log('Price:', product.price);
      console.log('Category:', product.category);
    });
    
    console.log('\n=== Database Check Complete ===');
    
  } catch (error) {
    console.error('Database check error:', error);
  } finally {
    await sequelize.close();
  }
}

checkDatabase(); 