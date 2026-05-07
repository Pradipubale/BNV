const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const indianUsers = [
    {
        firstName: 'Arjun',
        lastName: 'Mehta',
        email: 'arjun.mehta@example.com',
        mobile: '9876543210',
        gender: 'Male',
        status: 'Active',
        location: 'Mumbai',
        profile: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    {
        firstName: 'Priya',
        lastName: 'Sharma',
        email: 'priya.sharma@example.com',
        mobile: '9123456789',
        gender: 'Female',
        status: 'Active',
        location: 'Delhi',
        profile: 'https://randomuser.me/api/portraits/women/1.jpg'
    },
    {
        firstName: 'Rohan',
        lastName: 'Verma',
        email: 'rohan.verma@example.com',
        mobile: '9988776655',
        gender: 'Male',
        status: 'Active',
        location: 'Bangalore',
        profile: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    {
        firstName: 'Ananya',
        lastName: 'Iyer',
        email: 'ananya.iyer@example.com',
        mobile: '9898989898',
        gender: 'Female',
        status: 'Active',
        location: 'Chennai',
        profile: 'https://randomuser.me/api/portraits/women/2.jpg'
    },
    {
        firstName: 'Vikram',
        lastName: 'Singh',
        email: 'vikram.singh@example.com',
        mobile: '9765432101',
        gender: 'Male',
        status: 'InActive',
        location: 'Jaipur',
        profile: 'https://randomuser.me/api/portraits/men/3.jpg'
    },
    {
        firstName: 'Sanya',
        lastName: 'Malhotra',
        email: 'sanya.m@example.com',
        mobile: '9654321098',
        gender: 'Female',
        status: 'Active',
        location: 'Chandigarh',
        profile: 'https://randomuser.me/api/portraits/women/3.jpg'
    },
    {
        firstName: 'Karan',
        lastName: 'Johar',
        email: 'karan.j@example.com',
        mobile: '9543210987',
        gender: 'Male',
        status: 'Active',
        location: 'Pune',
        profile: 'https://randomuser.me/api/portraits/men/4.jpg'
    },
    {
        firstName: 'Ishani',
        lastName: 'Das',
        email: 'ishani.das@example.com',
        mobile: '9432109876',
        gender: 'Female',
        status: 'Active',
        location: 'Kolkata',
        profile: 'https://randomuser.me/api/portraits/women/4.jpg'
    },
    {
        firstName: 'Aditya',
        lastName: 'Reddy',
        email: 'aditya.r@example.com',
        mobile: '9321098765',
        gender: 'Male',
        status: 'InActive',
        location: 'Hyderabad',
        profile: 'https://randomuser.me/api/portraits/men/5.jpg'
    },
    {
        firstName: 'Meera',
        lastName: 'Nair',
        email: 'meera.nair@example.com',
        mobile: '9210987654',
        gender: 'Female',
        status: 'Active',
        location: 'Kochi',
        profile: 'https://randomuser.me/api/portraits/women/5.jpg'
    }
];

const seedDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_assessment';
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB for seeding...');

        await User.deleteMany({});
        console.log('Old data cleared.');

        await User.insertMany(indianUsers);
        console.log(`${indianUsers.length} Indian sample users added successfully!`);

        mongoose.connection.close();
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDB();
