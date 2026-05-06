const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    mobile: { type: String, required: true },
    gender: { type: String, enum: ['Male', 'Female'], required: true },
    status: { type: String, enum: ['Active', 'InActive'], default: 'Active' },
    profile: { type: String },
    location: { type: String }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);
module.exports = User;
