import axios from 'axios';
import { API_URL } from '../utils/constants';

const api = axios.create({
    baseURL: API_URL,
});

export const getUsers = (page = 1, limit = 10, search = '', gender = 'All', status = 'All') => {
    return api.get(`/users?page=${page}&limit=${limit}&search=${search}&gender=${gender}&status=${status}`);
};

export const getUser = (id) => {
    return api.get(`/users/${id}`);
};

export const createUser = (userData) => {
    return api.post('/users', userData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const updateUser = (id, userData) => {
    return api.put(`/users/${id}`, userData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const deleteUser = (id) => {
    return api.delete(`/users/${id}`);
};

export const exportUsers = () => {
    window.open(`${API_URL}/users/export/csv`, '_blank');
};
