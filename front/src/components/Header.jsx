import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header bg-dark text-white text-center py-2 mb-4">
            <div className="container">
                <Link to="/" className="header-link">
                    <h4 className="m-0">Bits & Volts User Directory</h4>
                </Link>
            </div>
        </header>
    );
};

export default Header;
