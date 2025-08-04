const { connectDB } = require('./config/db');
const { User, LoginEvent } = require('./models');

const testLoginEvents = async () => {
  try {
    await connectDB();
    
    // Get all login events
    const loginEvents = await LoginEvent.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['email', 'username']
        }
      ],
      order: [['loginTime', 'DESC']]
    });
    
    console.log('📊 Current login events in database:');
    console.log('Total login events:', loginEvents.length);
    
    if (loginEvents.length === 0) {
      console.log('❌ No login events found in database');
      console.log('💡 Try logging in with a user to create login events');
    } else {
      loginEvents.forEach((event, index) => {
        console.log(`${index + 1}. User: ${event.user ? event.user.email : 'N/A'}`);
        console.log(`   Time: ${event.loginTime}`);
        console.log(`   Status: ${event.success ? '✅ Success' : '❌ Failed'}`);
        console.log(`   IP: ${event.ipAddress || 'N/A'}`);
        console.log('---');
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error checking login events:', error);
    process.exit(1);
  }
};

testLoginEvents(); 