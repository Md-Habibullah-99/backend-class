import mongoose from 'mongoose';

mongoose.set('sanitizeFilter', true);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.log('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
