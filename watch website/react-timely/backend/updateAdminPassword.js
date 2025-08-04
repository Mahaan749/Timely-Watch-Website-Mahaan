const { connectDB } = require('./config/db');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

const updateAdminPassword = async () => {
  try {
    await connectDB();
    
    // Find the admin user
    const adminUser = await User.findOne({
      where: { email: 'admin@admin.com' }
    });
    
    if (adminUser) {
      // Update password to 'admin123' (simple and easy to remember)
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      await adminUser.update({
        password: hashedPassword
      });
      
      console.log('Admin password updated successfully!');
      console.log('New admin credentials:');
      console.log('Email: admin@admin.com');
      console.log('Password: admin123');
    } else {
      // Create admin user if it doesn't exist
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      await User.create({
        username: 'admin',
        email: 'admin@admin.com',
        password: hashedPassword,
        role: 'admin'
      });
      
      console.log('Admin user created successfully!');
      console.log('Admin credentials:');
      console.log('Email: admin@admin.com');
      console.log('Password: admin123');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error updating admin password:', error);
    process.exit(1);
  }
};

updateAdminPassword(); 