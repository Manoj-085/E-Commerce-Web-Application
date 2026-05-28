const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('\n📝 SOLUTION:');
    console.log('1. Create free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas');
    console.log('2. Get connection string from: Connect > Drivers > Node.js');
    console.log('3. Update MONGO_URI in backend/.env');
    console.log('4. Restart this server\n');
    
    // Don't exit - allow server to run for API health checks
    console.log('Server will continue running. API will return database connection errors until MongoDB is configured.\n');
  }
};

module.exports = connectDB;
