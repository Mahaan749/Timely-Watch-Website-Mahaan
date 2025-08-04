const { connectDB } = require('./config/db');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

const createAdminUser = async () => {
  try {
    await connectDB();
    
    // Check if admin user already exists
    const existingAdmin = await User.findOne({
      where: { email: 'admin@admin.com' }
    });
    
    if (existingAdmin) {
      console.log('Admin user already exists. Updating password...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@12345', salt);
      
      await existingAdmin.update({
        password: hashedPassword,
        role: 'admin'
      });
      
      console.log('✅ Admin user updated successfully!');
      console.log('Email: admin@admin.com');
      console.log('Password: Admin@12345');
    } else {
      // Create new admin user
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@12345', salt);
      
      await User.create({
        username: 'admin',
        email: 'admin@admin.com',
        password: hashedPassword,
        role: 'admin'
      });
      
      console.log('✅ Admin user created successfully!');
      console.log('Email: admin@admin.com');
      console.log('Password: Admin@12345');
    }
    
    // Verify the admin user can be found
    const adminUser = await User.findOne({
      where: { email: 'admin@admin.com' }
    });
    
    if (adminUser) {
      console.log('✅ Admin user verification successful!');
      console.log('User ID:', adminUser.id);
      console.log('Role:', adminUser.role);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

createAdminUser(); 