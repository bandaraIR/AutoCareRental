const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Car = require('../models/Car');
const { protect } = require('../middleware/authMiddleware');

// ... (existing POST / route remains, but could be made protected if forced)

// @route   POST /api/bookings
// @desc    Create a new booking (Protected or Public with guest support)
router.post('/', async (req, res) => {
    // ... (existing implementation) ...
    // Note: If using token to identify user, logic inside might change to use req.user._id if available
    // For now, keeping existing body-based logic but will enhance later if time permits.
    // Actually, I'll allow creating booking with auth token handling in next steps if needed.
    // Re-using existing code for this tool call to focus on new endpoints.
    try {
        const {
            vehicleId,
            pickupDate,
            returnDate,
            pickupLocation,
            returnLocation,
            pickupTime,
            returnTime,
            totalPrice,
            guestDetails
        } = req.body;

        // 1. Double-check availability
        const start = new Date(pickupDate);
        const end = new Date(returnDate);

        const conflictingBooking = await Booking.findOne({
            vehicleId: vehicleId,
            status: { $ne: 'cancelled' },
            $or: [
                { pickupDate: { $lte: end }, returnDate: { $gte: start } }
            ]
        });

        if (conflictingBooking) {
            return res.status(400).json({
                success: false,
                message: 'Vehicle is no longer available for these dates.'
            });
        }

        // Logic to extract userId from token if sent in header (handled by middleware if added) 
        // OR rely on frontend sending it.
        // Currently frontend sends guestDetails. 
        // Let's keep it simple: if payload has userId, use it.

        const newBooking = new Booking({
            vehicleId,
            userId: req.body.userId || null, // Allow linking to user
            pickupDate,
            returnDate,
            pickupLocation,
            returnLocation,
            pickupTime,
            returnTime,
            totalPrice,
            guestDetails,
            status: 'confirmed'
        });

        await newBooking.save();

        res.status(201).json({
            success: true,
            message: 'Booking confirmed successfully',
            booking: newBooking
        });

    } catch (err) {
        console.error('Booking Error:', err);
        res.status(500).json({ success: false, message: 'Server error processing booking' });
    }
});

// @route   GET /api/bookings/my-bookings
// @desc    Get logged-in user's bookings
// @access  Private
router.get('/my-bookings', protect, async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id })
            .populate('vehicleId') // Get car details
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (err) {
        console.error('Fetch Bookings Error:', err);
        res.status(500).json({ success: false, message: 'Server error fetching bookings' });
    }
});

// @route   PATCH /api/bookings/:id/cancel
// @desc    Cancel a booking
// @access  Private
router.patch('/:id/cancel', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Ensure user owns the booking
        if (booking.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized to cancel this booking' });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.json({ success: true, message: 'Booking cancelled successfully', booking });
    } catch (err) {
        console.error('Cancel Booking Error:', err);
        res.status(500).json({ success: false, message: 'Server error cancelling booking' });
    }
});

module.exports = router;
