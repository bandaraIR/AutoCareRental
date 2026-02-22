import axios from 'axios';

const API_URL = 'http://localhost:5002/api/locations';

// Get token from local storage
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const getAllLocations = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createLocation = async (locationData) => {
    const response = await axios.post(API_URL, locationData, getAuthHeader());
    return response.data;
};

export const updateLocation = async (id, locationData) => {
    const response = await axios.put(`${API_URL}/${id}`, locationData, getAuthHeader());
    return response.data;
};

export const deleteLocation = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeader());
    return response.data;
};
