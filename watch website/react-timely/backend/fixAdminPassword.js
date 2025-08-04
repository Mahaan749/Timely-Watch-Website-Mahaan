const { connectDB } = require('./config/db');
const bcrypt = require('bcryptjs');

const fixAdminPassword = async () => {
  try {
    const { sequelize } = require('./config/db');
    await connectDB();
    
    // Create a simple password hash
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Mahaan@123', salt);
    
    // Update admin password directly using raw SQL to avoid hooks
    await sequelize.query(
      'UPDATE Users SET password = ?, updatedAt = NOW() WHERE email = ?',
      {
        replacements: [hashedPassword, 'admin@admin.com'],
        type: sequelize.QueryTypes.UPDATE
      }
    );
    
    console.log('✅ Admin password updated successfully!');
    console.log('Email: admin@admin.com');
    console.log('Password: Mahaan@123');
    
    // Verify the update worked
    const [adminUser] = await sequelize.query(
      'SELECT * FROM Users WHERE email = ?',
      {
        replacements: ['admin@admin.com'],
        type: sequelize.QueryTypes.SELECT
      }
    );
    
    if (adminUser) {
      const isValid = await bcrypt.compare('Mahaan@123', adminUser.password);
      console.log(`Password verification: ${isValid ? '✅ Works' : '❌ Failed'}`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

fixAdminPassword(); 