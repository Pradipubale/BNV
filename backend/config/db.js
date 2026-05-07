const mongoose = require('mongoose');
const User = require('../models/User');

const indianUsers = [
  { firstName: 'Arjun', lastName: 'Mehta', email: 'arjun.mehta@example.com', mobile: '9876543210', gender: 'Male', status: 'Active', location: 'Mumbai', profile: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@example.com', mobile: '9123456789', gender: 'Female', status: 'Active', location: 'Delhi', profile: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { firstName: 'Rohan', lastName: 'Verma', email: 'rohan.verma@example.com', mobile: '9988776655', gender: 'Male', status: 'Active', location: 'Bangalore', profile: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { firstName: 'Ananya', lastName: 'Iyer', email: 'ananya.iyer@example.com', mobile: '9898989898', gender: 'Female', status: 'Active', location: 'Chennai', profile: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { firstName: 'Vikram', lastName: 'Singh', email: 'vikram.singh@example.com', mobile: '9765432101', gender: 'Male', status: 'InActive', location: 'Jaipur', profile: 'https://randomuser.me/api/portraits/men/3.jpg' },
  { firstName: 'Sanya', lastName: 'Malhotra', email: 'sanya.m@example.com', mobile: '9654321098', gender: 'Female', status: 'Active', location: 'Chandigarh', profile: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { firstName: 'Karan', lastName: 'Johar', email: 'karan.j@example.com', mobile: '9543210987', gender: 'Male', status: 'Active', location: 'Pune', profile: 'https://randomuser.me/api/portraits/men/4.jpg' },
  { firstName: 'Ishani', lastName: 'Das', email: 'ishani.das@example.com', mobile: '9432109876', gender: 'Female', status: 'Active', location: 'Kolkata', profile: 'https://randomuser.me/api/portraits/women/4.jpg' },
  { firstName: 'Aditya', lastName: 'Reddy', email: 'aditya.r@example.com', mobile: '9321098765', gender: 'Male', status: 'InActive', location: 'Hyderabad', profile: 'https://randomuser.me/api/portraits/men/5.jpg' },
  { firstName: 'Meera', lastName: 'Nair', email: 'meera.nair@example.com', mobile: '9210987654', gender: 'Female', status: 'Active', location: 'Kochi', profile: 'https://randomuser.me/api/portraits/women/5.jpg' }
];

const seedIfEmpty = async () => {
  const count = await User.countDocuments();
  if (count === 0) {
    console.log('Database is empty. Seeding Indian sample data...');
    await User.insertMany(indianUsers);
    console.log('Seeding complete!');
  }
};

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_assessment';

    try {
      const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      await seedIfEmpty();
    } catch (localError) {
      console.log('Local MongoDB not running. Automatically starting In-Memory MongoDB...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const memoryUri = mongoServer.getUri();
      const conn = await mongoose.connect(memoryUri);
      console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);
      await seedIfEmpty();
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
