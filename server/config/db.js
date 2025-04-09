const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log('Attempting to connect to MongoDB...');
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log(`Database Name: ${conn.connection.name}`);
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
        console.error('Connection URI:', process.env.MONGODB_URI.replace(/\/\/[^@]+@/, '//****:****@'));
        process.exit(1);
    }
};

module.exports = connectDB; 