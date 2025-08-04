const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'your_mongodb_connection_string_here';

async function dropUsernameUniqueIndex() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
    const result = await mongoose.connection.db.collection('users').dropIndex('username_1');
    console.log('Dropped index:', result);
    process.exit(0);
  } catch (err) {
    console.error('Error dropping index:', err);
    process.exit(1);
  }
}

dropUsernameUniqueIndex(); 