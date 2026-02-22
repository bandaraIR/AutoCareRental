// models/Car.js
const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Model is required'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: [1900, 'Year must be valid'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  color: {
    type: String,
    trim: true
  },
  licensePlate: {
    type: String,
    required: [true, 'License plate is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Sports', 'Van'],
    default: 'Sedan'
  },
  seats: {
    type: Number,
    default: 5,
    min: [2, 'Seats must be at least 2'],
    max: [15, 'Seats cannot exceed 15']
  },
  transmission: {
    type: String,
    enum: ['Automatic', 'Manual'],
    default: 'Automatic'
  },
  fuelType: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
    default: 'Petrol'
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Price per day is required'],
    min: [0, 'Price must be positive']
  },
  mileage: {
    type: Number,
    default: 0,
    min: [0, 'Mileage must be positive']
  },
  features: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['Available', 'Rented', 'Maintenance', 'Unavailable'],
    default: 'Available'
  },
  imageUrl: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for faster queries
carSchema.index({ status: 1, pricePerDay: 1 });
carSchema.index({ brand: 1, model: 1 });

module.exports = mongoose.model('Car', carSchema);