var mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose
 * Uses MONGODB_URI environment variable or defaults to local MongoDB
 */
async function connect() {
  var mongoUri = process.env.MONGODB_URI;

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }

  // Handle connection events
  mongoose.connection.on('error', function (err) {
    console.error('MongoDB connection error:', err);
  });

  mongoose.connection.on('disconnected', function () {
    console.log('MongoDB disconnected');
  });

  // Handle app termination
  process.on('SIGINT', function () {
    mongoose.connection.close(function () {
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });
  });
}

module.exports = { connect };
