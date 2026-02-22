import axios from 'axios';

const API_URL = 'http://localhost:5002/api/users';

// Create axios instance with auth header
const api = axios.create({
    baseURL: API_URL,
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle errors
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response) {
            throw new Error(error.response.data.message || 'Server error');
        } else if (error.request) {
            throw new Error('Network error');
        } else {
            throw new Error(error.message);
        }
    }
);

export const getAllUsers = async () => {
    const response = await api.get('/');
    return response;
};

export const deleteUser = async (id) => {
    const response = await api.delete(`/${id}`);
    return response;
};

// Create new user (admin only)
export const createUser = async (userData) => {
    try {
        const response = await api.post('/', userData);
        return response;
    } catch (error) {
        throw error.response?.data?.message || error.message || 'Error creating user';
    }
};

export const updateUserStatus = async (id, status) => {
    try {
        const response = await api.patch(`/${id}/status`, { status });
        return response;
    } catch (error) {
        throw error.response?.data?.message || 'Error updating user status';
    }
};
