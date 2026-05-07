import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUser } from '../api/userApi';
import { API_URL } from '../utils/constants';
import { toast } from 'react-toastify';

const UserDetails = () => {
    const [user, setUser] = useState(null);
    const { id } = useParams();

    const getProfileSrc = (profile) => {
        if (!profile) return null;
        if (profile.startsWith('http')) return profile;
        return `${API_URL.replace('/api', '')}${profile}`;
    };

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const { data } = await getUser(id);
                setUser(data);
            } catch (error) {
                toast.error('Failed to load user details');
            }
        };
        fetchDetails();
    }, [id]);

    if (!user) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return (
        <div className="details-container">
            <div className="details-card shadow-card">
                <div className="details-header">
                </div>
                <div className="details-body text-center">
                    {user.profile ? (
                        <img src={getProfileSrc(user.profile)} alt="Profile" className="details-avatar" />
                    ) : (
                        <div className="details-avatar-placeholder">👤</div>
                    )}
                    <h2 className="details-name">{user.firstName} {user.lastName}</h2>
                    <p className="details-email">{user.email}</p>
                    <div className="details-info mt-4">
                        <div className="info-item"><span className="info-label">Mobile</span> <span className="info-value">{user.mobile}</span></div>
                        <div className="info-item"><span className="info-label">Gender</span> <span className="info-value">{user.gender}</span></div>
                        <div className="info-item"><span className="info-label">Status</span> <span className="info-value"><span className={`status-badge ${user.status.toLowerCase()}`}>{user.status}</span></span></div>
                        <div className="info-item"><span className="info-label">Location</span> <span className="info-value">{user.location || 'N/A'}</span></div>
                    </div>
                    <div className="mt-5 pb-3">
                        <Link to="/users" className="btn btn-outline-maroon">Back to Users</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetails;
