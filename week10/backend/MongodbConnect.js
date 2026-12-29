const path = require('path');

// Reads the .env file in the main cn5006 folder
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env'), quiet: true });

const mongoose = require('mongoose');

async function connectDB() {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
        // The library keeps its books in its own database
        await mongoose.connect(uri, { dbName: 'BooksData' });

        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

module.exports = connectDB;
