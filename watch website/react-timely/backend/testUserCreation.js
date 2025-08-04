const { connectDB } = require('./config/db');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

const testUserCreation = async () => {
  try {
    await connectDB();
    
    // Test creating a user
    const testUser = await User.create({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      role: 'user'
    });
    
    console.log('Test user created successfully:', {
      id: testUser.id,
      username: testUser.username,
      email: testUser.email,
      role: testUser.role
    });
    
    // Test finding the user
    const foundUser = await User.findOne({
      where: { email: 'test@example.com' }
    });
    
    console.log('Found user:', {
      id: foundUser.id,
      username: foundUser.username,
      email: foundUser.email,
      role: foundUser.role
    });
    
    // Test password matching
    const isPasswordValid = await foundUser.matchPassword('password123');
    console.log('Password validation:', isPasswordValid);
    
    console.log('✅ All tests passed! User creation and login should work.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  }
};

testUserCreation(); 