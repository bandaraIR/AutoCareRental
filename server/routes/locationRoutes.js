const express = require('express');
const router = express.Router();
const Location = require('../models/Location');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get all locations
// @route   GET /api/locations
// @access  Public
router.get('/', async (req, res) => {
    try {
        const locations = await Location.find({}).sort({ createdAt: -1 });
        res.json(locations);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Create a location
// @route   POST /api/locations
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const { name, address, contactNumber, status } = req.body;

        const locationExists = await Location.findOne({ name });
        if (locationExists) {
            return res.status(400).json({ message: 'Location already exists' });
        }

        const location = await Location.create({
            name,
            address,
            contactNumber,
            status: status || 'active',
        });

        res.status(201).json(location);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @desc    Update a location
// @route   PUT /api/locations/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const { name, address, contactNumber, status } = req.body;
        const location = await Location.findById(req.params.id);

        if (location) {
            location.name = name || location.name;
            location.address = address || location.address;
            location.contactNumber = contactNumber || location.contactNumber;
            location.status = status || location.status;

            const updatedLocation = await location.save();
            res.json(updatedLocation);
        } else {
            res.status(404).json({ message: 'Location not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Delete a location
// @route   DELETE /api/locations/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const location = await Location.findById(req.params.id);

        if (location) {
            await location.deleteOne();
            res.json({ message: 'Location removed' });
        } else {
            res.status(404).json({ message: 'Location not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
