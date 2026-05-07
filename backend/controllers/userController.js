const User = require('../models/User');

const createUser = async (req, res) => {
    try {
        const { firstName, lastName, email, mobile, gender, status, location } = req.body;
        const profile = req.file ? `/uploads/${req.file.filename}` : '';

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            firstName, lastName, email, mobile, gender, status, profile, location
        });

        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';
        const gender = req.query.gender || 'All';
        const status = req.query.status || 'All';

        let query = {};

        if (search) {
            const mongoose = require('mongoose');
            const isObjectId = mongoose.Types.ObjectId.isValid(search);

            query.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { mobile: { $regex: search, $options: 'i' } }
            ];

            if (isObjectId) {
                query.$or.push({ _id: search });
            }
        }

        if (gender !== 'All') {
            query.gender = gender;
        }

        if (status !== 'All') {
            query.status = status;
        }

        const count = await User.countDocuments(query);
        const users = await User.find(query)
            .limit(limit)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        res.json({
            users,
            page,
            pages: Math.ceil(count / limit),
            total: count
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const { firstName, lastName, email, mobile, gender, status, location } = req.body;
        let profile = user.profile;
        if (req.file) {
            profile = `/uploads/${req.file.filename}`;
        }

        user.firstName = firstName || user.firstName;
        user.lastName = lastName || user.lastName;
        user.email = email || user.email;
        user.mobile = mobile || user.mobile;
        user.gender = gender || user.gender;
        user.status = status || user.status;
        user.profile = profile;
        user.location = location || user.location;

        const updatedUser = await user.save();
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        await user.deleteOne();
        res.json({ message: 'User removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const exportUsersCsv = async (req, res) => {
    try {
        const { Parser } = require('json2csv');
        const users = await User.find({}).sort({ createdAt: -1 }).lean();

        if (users.length === 0) {
            return res.status(404).json({ message: 'No users to export' });
        }

        const data = users.map(user => ({
            ID: user._id,
            FirstName: user.firstName,
            LastName: user.lastName,
            Email: user.email,
            Mobile: user.mobile,
            Gender: user.gender,
            Status: user.status,
            Location: user.location,
            CreatedAt: user.createdAt
        }));

        const parser = new Parser();
        const csv = parser.parse(data);

        res.header('Content-Type', 'text/csv');
        res.attachment('users.csv');
        return res.send(csv);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    exportUsersCsv
};
