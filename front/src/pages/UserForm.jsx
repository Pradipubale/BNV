import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getUser, createUser, updateUser } from '../api/userApi';

const UserForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        gender: '',
        status: '',
        location: ''
    });
    const [profilePic, setProfilePic] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            setIsEdit(true);
            fetchUser();
        }
    }, [id]);

    const fetchUser = async () => {
        try {
            const { data } = await getUser(id);
            setFormData({
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                gender: data.gender,
                status: data.status,
                location: data.location,
            });
        } catch (error) {
            navigate('/users');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setProfilePic(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate each field based on commonly used rules
        let errorMsg = '';
        if (formData.firstName.trim().length < 2) errorMsg = 'First name must be at least 2 characters';
        else if (formData.lastName.trim().length < 2) errorMsg = 'Last name must be at least 2 characters';
        else if (!/^\d{10}$/.test(formData.mobile)) errorMsg = 'Mobile number must be exactly 10 digits';

        if (errorMsg) {
            return toast.error(errorMsg);
        }

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            data.append(key, formData[key]);
        });
        if (profilePic) {
            data.append('profile', profilePic);
        }

        try {
            if (isEdit) {
                await updateUser(id, data);
                toast.success('User updated successfully');
            } else {
                await createUser(data);
                toast.success('User registered successfully');
            }
            navigate('/users');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="form-container">
            <h2 className="form-title">{isEdit ? 'Edit Your Details' : 'Register Your Details'}</h2>
            <div className="form-wrapper shadow-card">
                <div className="form-avatar">
                    <div className="avatar-placeholder">👤</div>
                </div>
                <form onSubmit={handleSubmit} className="custom-form">
                    <div className="form-row">
                        <div className="input-group">
                            <label>First name</label>
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter FirstName" required />
                        </div>
                        <div className="input-group">
                            <label>Last Name</label>
                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Enter LastName" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>Email address</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter Email" required />
                        </div>
                        <div className="input-group">
                            <label>Mobile</label>
                            <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Enter Mobile" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>Select Your Gender</label>
                            <div className="radio-group">
                                <label>
                                    <input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleChange} required /> Male
                                </label>
                                <label>
                                    <input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleChange} required /> Female
                                </label>
                            </div>
                        </div>
                        <div className="input-group">
                            <label>Select Your Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} required>
                                <option value="" disabled>Select...</option>
                                <option value="Active">Active</option>
                                <option value="InActive">InActive</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>Select Your Profile</label>
                            <input type="file" name="profile" onChange={handleFileChange} className="file-input" accept="image/*" />
                        </div>
                        <div className="input-group">
                            <label>Enter Your Location</label>
                            <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Enter Your Location" />
                        </div>
                    </div>

                    <div className="form-action-buttons">
                        <Link to="/users" className="btn btn-outline-maroon btn-block">Back</Link>
                        <button type="submit" className="btn btn-maroon btn-block">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserForm;
