// services/carService.js
import axios from 'axios';

const API_URL = 'http://localhost:5002/api/cars';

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
      // Server responded with error status
      const message = error.response.data?.message ||
        error.response.data?.errors?.[0] ||
        'Server error occurred';
      throw new Error(message);
    } else if (error.request) {
      // Request made but no response
      throw new Error('Network error. Please check your connection.');
    } else {
      // Something else happened
      throw new Error(error.message || 'An error occurred');
    }
  }
);

// Get all cars
export const getAllCars = async () => {
  try {
    const response = await api.get('/');
    return response;
  } catch (error) {
    console.error('Error fetching cars:', error);
    throw error;
  }
};

// Get single car
export const getCarById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response;
  } catch (error) {
    console.error('Error fetching car:', error);
    throw error;
  }
};

// Add new car
export const addCar = async (carData) => {
  try {
    console.log('Sending car data:', carData);

    // Check if we need to send FormData (for file upload)
    let requestData = carData;
    let headers = {};

    if (carData.image instanceof File) {
      const formData = new FormData();
      Object.keys(carData).forEach(key => {
        formData.append(key, carData[key]);
      });
      requestData = formData;
      headers['Content-Type'] = 'multipart/form-data';
    }

    const response = await api.post('/', requestData, { headers });
    console.log('Car added successfully:', response);
    return response;
  } catch (error) {
    console.error('Error adding car:', error);
    throw error;
  }
};

// Update car
export const updateCar = async (id, carData) => {
  try {
    // Check if we need to send FormData (for file upload)
    let requestData = carData;
    let headers = {};

    // Check if any field is a File object (specifically 'image')
    const hasFile = Object.values(carData).some(value => value instanceof File);

    if (hasFile) {
      const formData = new FormData();
      Object.keys(carData).forEach(key => {
        // Only append valid values
        if (carData[key] !== null && carData[key] !== undefined) {
          formData.append(key, carData[key]);
        }
      });
      requestData = formData;
      headers['Content-Type'] = 'multipart/form-data';
    }

    const response = await api.put(`/${id}`, requestData, { headers });
    return response;
  } catch (error) {
    console.error('Error updating car:', error);
    throw error;
  }
};

// Delete car
export const deleteCar = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response;
  } catch (error) {
    console.error('Error deleting car:', error);
    throw error;
  }
};