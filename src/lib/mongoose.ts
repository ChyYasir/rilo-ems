import mongoose from 'mongoose';

if (!process.env.MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

export async function connectToDatabase() {
  try {
    if (mongoose.connections[0].readyState) {
      return mongoose.connection;
    }

    await mongoose.connect(process.env.MONGODB_URI as string);
    return mongoose.connection;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
} 