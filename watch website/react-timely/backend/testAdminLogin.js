const { connectDB } = require('./config/db');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

const testAdminLogin = async () => {
  try {
    await connectDB();
    
    // Find admin user
    const adminUser = await User.findOne({
      where: { email: 'admin@admin.com' }
    });
    
    if (!adminUser) {
      console.log('❌ Admin user not found');
      return;
    }
    
    console.log('✅ Admin user found:');
    console.log('ID:', adminUser.id);
    console.log('Email:', adminUser.email);
    console.log('Role:', adminUser.role);
    console.log('Password hash:', adminUser.password.substring(0, 20) + '...');
    
    // Test different passwords
    const passwordsToTest = ['admin123', 'Admin@12345', 'admin', 'password'];
    
    for (const password of passwordsToTest) {
      const isValid = await bcrypt.compare(password, adminUser.password);
      console.log(`Password "${password}": ${isValid ? '✅ Valid' : '❌ Invalid'}`);
    }
    
    // Create a new simple password
    console.log('\n🔧 Creating new admin password...');
    const salt = await bcrypt.genSalt(10);
    const newPassword = 'admin123';
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    await adminUser.update({
      password: hashedPassword
    });
    
    console.log('✅ Admin password updated to: admin123');
    
    // Test the new password
    const testNewPassword = await bcrypt.compare(newPassword, adminUser.password);
    console.log(`New password test: ${testNewPassword ? '✅ Works' : '❌ Failed'}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

testAdminLogin(); 