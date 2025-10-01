const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ecommerce-app', {
     useNewUrlParser: true,
    useUnifiedTopology: true,
    })
    console.log('Connected to MongoDB');
}
    catch (error) {
      console.error('Database connection error:', error);
    }
};

module.exports = connectDB;