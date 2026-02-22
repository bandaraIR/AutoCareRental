const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    vehicleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Optional for guest checkouts if needed later
    },
    guestDetails: {
        firstName: String,
        lastName: String,
        email: String,
        phone: String,
        comments: String
    },
    pickupLocation: {
        type: String,
        required: true
    },
    returnLocation: {
        type: String,
        required: true
    },
    pickupDate: {
        type: Date,
        required: true
    },
    returnDate: {
        type: Date,
        required: true
    },
    pickupTime: String,
    returnTime: String,
    totalPrice: {
        type: Number,
        required: true
    },
    paymentProvider: {
        type: String,
        enum: ['stripe'],
        default: 'stripe'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    paymentIntentId: String,
    checkoutSessionId: String,
    paidAt: Date,
    status: {
        type: String,
        enum: ['confirmed', 'cancelled', 'completed', 'pending'],
        default: 'confirmed'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Booking', bookingSchema);
