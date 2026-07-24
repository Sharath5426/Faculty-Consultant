const mongoose = require('mongoose');
require('dotenv').config();

const dbUrl = process.env.DB_URL || 'mongodb://127.0.0.1:27017/classroom';

const connectToMongo = async () => {
    mongoose.set('strictQuery', false);

    try {
        await mongoose.connect(dbUrl, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log('DATABASE CONNECTED');
    } catch (err) {
        console.log('OH NO ERROR!!!!');
        console.log(err);
        console.log('Falling back to local MongoDB at mongodb://127.0.0.1:27017/classroom');

        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/classroom', {
                serverSelectionTimeoutMS: 5000,
            });
            console.log('DATABASE CONNECTED TO LOCAL MONGODB');
        } catch (localErr) {
            console.log('LOCAL DATABASE CONNECTION FAILED');
            console.log(localErr);
        }
    }
};

module.exports = connectToMongo;