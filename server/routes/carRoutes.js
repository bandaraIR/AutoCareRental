const express = require('express');
const router = express.Router();
const {
  getAllCars,
  createCar,
  deleteCar,
  updateCar
} = require('../controllers/carController');

// /api/cars

const upload = require('../config/multerConfig');

// /api/cars
router.get('/', getAllCars);
router.post('/', upload.single('image'), createCar);
router.put('/:id', upload.single('image'), updateCar);
router.delete('/:id', deleteCar);

module.exports = router;