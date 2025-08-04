require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    const email = 'admin@admin.com';
    const password = 'Admin@12345';

    // Force delete any existing admin user with this email
    await User.deleteMany({ email });
    console.log('Deleted any existing admin user with this email.');

    const admin = new User({
      username: 'Admin',
      email,
      password, // Save plain password, let Mongoose hash it
      role: 'admin',
    });
    await admin.save();
    console.log('Admin user created!');
  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

createAdmin(); 