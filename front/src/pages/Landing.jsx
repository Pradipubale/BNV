import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
    return (
        <div className="landing-container">
            <div className="landing-content">
                <div className="landing-icon">👥</div>
                <h1 className="landing-title">BNV User Management</h1>
                <p className="landing-subtitle">
                    Welcome back to the Bits & Volts centralized platform. From here, you can seamlessly add new members, update existing profiles, and keep track of your organization's directory.
                </p>
                <div className="landing-actions mt-5 pb-3">
                    <Link to="/users" className="btn btn-maroon landing-btn">Enter Dashboard &rarr;</Link>
                </div>
            </div>
        </div>
    );
};

export default Landing;
