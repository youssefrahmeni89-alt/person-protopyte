// db.js - MongoDB Connection Setup
// This module handles the connection to MongoDB using Mongoose

import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Get MongoDB URI from environment variables
const mongoUri = process.env.MONGO_URI;

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect to MongoDB with specified options
    // useNewUrlParser: true - Uses the new URL parser
    // useUnifiedTopology: true - Uses the new connection management engine
    await mongoose.connect(mongoUri, { 
      useNewUrlParser: true, 
      useUnifiedTopology: true 
    });
    
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);
    // Exit process if connection fails
    process.exit(1);
  }
};

export default connectDB;
