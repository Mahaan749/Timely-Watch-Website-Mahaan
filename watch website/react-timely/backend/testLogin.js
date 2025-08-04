const { connectDB } = require('./config/db');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

const testLogin = async () => {
  try {
    await connectDB();
    
    // Test admin login
    const adminUser = await User.findOne({
      where: { email: 'admin@admin.com' }
    });
    
    if (!adminUser) {
      console.log('❌ Admin user not found');
      return;
    }
    
    console.log('✅ Admin user found:', {
      id: adminUser.id,
      email: adminUser.email,
      role: adminUser.role
    });
    
    // Test password matching
    const isPasswordValid = await adminUser.matchPassword('Admin@12345');
    console.log('Password validation for Admin@12345:', isPasswordValid);
    
    // Test wrong password
    const isWrongPasswordValid = await adminUser.matchPassword('wrongpassword');
    console.log('Password validation for wrong password:', isWrongPasswordValid);
    
    if (isPasswordValid) {
      console.log('✅ Login should work with admin@admin.com / Admin@12345');
    } else {
      console.log('❌ Login will fail - password issue');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error testing login:', error);
    process.exit(1);
  }
};

testLogin(); 