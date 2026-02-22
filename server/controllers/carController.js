const Car = require('../models/Car');

// GET all cars
const Booking = require('../models/Booking');

// GET all cars (with optional date filtering)
exports.getAllCars = async (req, res) => {
  try {
    const { pickupDate, returnDate } = req.query;
    let query = {};

    // 1. If dates are provided, find booked car IDs
    if (pickupDate && returnDate) {
      const start = new Date(pickupDate);
      const end = new Date(returnDate);

      // Find bookings that overlap with requested range
      const overlappingBookings = await Booking.find({
        status: { $ne: 'cancelled' },
        $or: [
          { pickupDate: { $lte: end }, returnDate: { $gte: start } }
        ]
      }).select('vehicleId');

      const bookedCarIds = overlappingBookings.map(b => b.vehicleId);

      // Exclude these cars
      if (bookedCarIds.length > 0) {
        query._id = { $nin: bookedCarIds };
      }
    }

    const cars = await Car.find(query).sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    console.error('Error fetching cars:', err);
    res.status(500).json({ message: 'Failed to fetch cars' });
  }
};

// ADD car (admin)
// ADD car (admin)
exports.createCar = async (req, res) => {
  try {
    let carData = { ...req.body };

    // Handle file upload
    if (req.file) {
      // Construct full URL (assuming server runs on same host/port logic or use relative path)
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      carData.imageUrl = `${baseUrl}/uploads/${req.file.filename}`;
    }

    const car = await Car.create(carData);
    res.status(201).json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE car
exports.updateCar = async (req, res) => {
  try {
    let updateData = { ...req.body };

    // Handle file upload
    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      updateData.imageUrl = `${baseUrl}/uploads/${req.file.filename}`;
    }

    const car = await Car.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE car
exports.deleteCar = async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: 'Car deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete car' });
  }
};