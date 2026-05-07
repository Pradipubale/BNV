import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getUsers, deleteUser, exportUsers } from '../api/userApi';
import { API_URL } from '../utils/constants';

const Home = () => {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [search, setSearch] = useState('');
    const [gender, setGender] = useState('All');
    const [status, setStatus] = useState('All');
    const navigate = useNavigate();

    const getProfileSrc = (profile) => {
        if (!profile) return null;
        if (profile.startsWith('http')) return profile;
        return `${API_URL.replace('/api', '')}${profile}`;
    };

    const fetchUsers = useCallback(async () => {
        try {
            const { data } = await getUsers(page, 10, search, gender, status);
            setUsers(data.users);
            setPages(data.pages);
        } catch (error) {
            toast.error('Failed to load users');
        }
    }, [page, search, gender, status]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchUsers();
        }, 400); // 400ms delay for auto search

        return () => clearTimeout(delayDebounceFn);
    }, [page, search, gender, status, fetchUsers]);

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPage(1);
    };

    useEffect(() => {
        const closeMenu = () => setDropdownOpen(null);
        document.body.addEventListener('click', closeMenu);
        return () => document.body.removeEventListener('click', closeMenu);
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(id);
                toast.success('User deleted successfully');
                fetchUsers();
            } catch (error) {
                toast.error('Failed to delete user');
            }
        }
    };

    const [dropdownOpen, setDropdownOpen] = useState(null);
    const toggleDropdown = (id) => {
        if (dropdownOpen === id) setDropdownOpen(null);
        else setDropdownOpen(id);
    };

    return (
        <div className="home-container">
            <div className="action-bar gap-10">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <input
                        type="text"
                        placeholder="Search by Name, Email, Mobile or ID..."
                        value={search}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                    <button type="button" className="btn btn-maroon btn-search">Search</button>
                </form>

                <div className="filter-dropdowns">
                    <select className="filter-select" value={gender} onChange={(e) => { setGender(e.target.value); setPage(1); }}>
                        <option value="All">All Genders</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <select className="filter-select" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="InActive">InActive</option>
                    </select>
                </div>

                <div className="action-buttons">
                    <Link to="/add" className="btn btn-maroon btn-add">+ Add User</Link>
                    <button onClick={exportUsers} className="btn btn-maroon btn-export">Export To Csv</button>
                </div>
            </div>

            <div className="table-responsive">
                <table className="user-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>FullName</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Gender</th>
                            <th>Status</th>
                            <th>Profile</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? users.map((user, index) => (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.firstName} {user.lastName}</td>
                                <td>{user.email}</td>
                                <td>{user.mobile}</td>
                                <td>{user.gender === 'Male' ? 'M' : 'F'}</td>
                                <td>
                                    <div className={`status-badge ${user.status.toLowerCase()}`}>
                                        {user.status}
                                    </div>
                                </td>
                                <td>
                                    {user.profile ? (
                                        <img src={getProfileSrc(user.profile)} alt="profile" className="profile-img" />
                                    ) : (
                                        <div className="profile-placeholder">P</div>
                                    )}
                                </td>
                                <td className="action-cell">
                                    <button className="btn-action-trigger" onClick={(e) => { e.stopPropagation(); toggleDropdown(user._id); }}>
                                        ⋮
                                    </button>
                                    {dropdownOpen === user._id && (
                                        <div className="action-menu">
                                            <Link to={`/view/${user._id}`} className="menu-item view-item">O View</Link>
                                            <Link to={`/edit/${user._id}`} className="menu-item edit-item">✎ Edit</Link>
                                            <button onClick={() => handleDelete(user._id)} className="menu-item delete-item">🗑 Delete</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="8" className="text-center">No Users Found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {pages > 1 && (
                <div className="pagination">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="page-btn">
                        &larr;
                    </button>
                    {[...Array(pages).keys()].map(x => (
                        <button
                            key={x + 1}
                            className={`page-btn ${page === x + 1 ? 'active' : ''}`}
                            onClick={() => setPage(x + 1)}>
                            {x + 1}
                        </button>
                    ))}
                    <button
                        disabled={page === pages}
                        onClick={() => setPage(page + 1)}
                        className="page-btn">
                        &rarr;
                    </button>
                </div>
            )}
        </div>
    );
};

export default Home;
