// models/Vehicle.js
const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicleId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['car', 'van', 'SUV'],
    required: true
  },
  category: {
    type: String,
    enum: ['economy', 'compact', 'midsize', 'fullsize', 'luxury', 'premium'],
    required: true
  },
  make: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  transmission: {
    type: String,
    enum: ['automatic', 'manual'],
    default: 'automatic'
  },
  fuelType: {
    type: String,
    enum: ['petrol', 'diesel', 'hybrid', 'electric'],
    default: 'petrol'
  },
  seats: {
    type: Number,
    required: true
  },
  doors: {
    type: Number,
    default: 4
  },
  luggageCapacity: {
    type: Number, // in bags
    default: 2
  },
  features: [{
    type: String,
    enum: ['ac', 'bluetooth', 'gps', 'usb', 'sunroof', 'leather', 'heatedSeats', 'backupCamera']
  }],
  dailyRate: {
    type: Number,
    required: true
  },
  weeklyRate: {
    type: Number
  },
  monthlyRate: {
    type: Number
  },
  images: [{
    type: String,
    required: true
  }],
  locations: [{
    city: String,
    address: String,
    airportPickup: Boolean,
    coordinates: {
      lat: Number,
      lng: Number
    }
  }],
  availability: [{
    startDate: Date,
    endDate: Date,
    isAvailable: {
      type: Boolean,
      default: true
    },
    bookingId: String
  }],
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  reviewsCount: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  insuranceIncluded: {
    type: Boolean,
    default: true
  },
  unlimitedMileage: {
    type: Boolean,
    default: true
  },
  minimumAge: {
    type: Number,
    default: 21
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on save
vehicleSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Method to check availability
vehicleSchema.methods.isAvailableForDates = function(startDate, endDate) {
  const requestedStart = new Date(startDate);
  const requestedEnd = new Date(endDate);
  
  return this.availability.every(slot => {
    if (!slot.isAvailable) {
      const slotStart = new Date(slot.startDate);
      const slotEnd = new Date(slot.endDate);
      
      // Check for overlap
      return !(requestedStart < slotEnd && requestedEnd > slotStart);
    }
    return true;
  });
};

module.exports = mongoose.model('Vehicle', vehicleSchema);