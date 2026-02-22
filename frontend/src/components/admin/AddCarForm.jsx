// components/admin/AddCarForm.js
import { useState, useEffect } from 'react';
import './AddCarForm.css';

const AddCarForm = ({ onSubmit, onCancel, loading, initialData }) => {
  const [formData, setFormData] = useState({
    brand: initialData?.brand || '',
    model: initialData?.model || '',
    year: initialData?.year || new Date().getFullYear(),
    color: initialData?.color || '',
    licensePlate: initialData?.licensePlate || '',
    seats: initialData?.seats || 5,
    transmission: initialData?.transmission || 'Automatic',
    fuelType: initialData?.fuelType || 'Petrol',
    pricePerDay: initialData?.pricePerDay || '',
    mileage: initialData?.mileage || '',
    features: initialData?.features?.join(', ') || '',
    status: initialData?.status || 'Available',
    category: initialData?.category || 'Sedan',
    imageUrl: initialData?.imageUrl || ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        brand: initialData.brand || '',
        model: initialData.model || '',
        year: initialData.year || new Date().getFullYear(),
        color: initialData.color || '',
        licensePlate: initialData.licensePlate || '',
        seats: initialData.seats || 5,
        transmission: initialData.transmission || 'Automatic',
        fuelType: initialData.fuelType || 'Petrol',
        pricePerDay: initialData.pricePerDay || '',
        mileage: initialData.mileage || '',
        features: initialData.features?.join(', ') || '',
        status: initialData.status || 'Available',
        category: initialData.category || 'Sedan',
        imageUrl: initialData.imageUrl || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.licensePlate.trim()) newErrors.licensePlate = 'License plate is required';
    if (!formData.pricePerDay || formData.pricePerDay <= 0) newErrors.pricePerDay = 'Valid price is required';
    if (!formData.year || formData.year < 1900 || formData.year > new Date().getFullYear() + 1) newErrors.year = 'Valid year is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const carData = {
      ...formData,
      features: formData.features.split(',').map(f => f.trim()).filter(f => f),
      pricePerDay: parseFloat(formData.pricePerDay),
      year: parseInt(formData.year),
      seats: parseInt(formData.seats),
      mileage: formData.mileage ? parseInt(formData.mileage) : 0
    };

    onSubmit(carData);
  };

  return (
    <div className="add-car-form-container">
      <div className="add-car-form-header">
        <h2>{initialData ? 'Edit Car' : 'Add New Car'}</h2>
        <button className="close-btn" onClick={onCancel} disabled={loading}>×</button>
      </div>

      <form onSubmit={handleSubmit} className="add-car-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Brand *</label>
            <input type="text" name="brand" value={formData.brand} onChange={handleChange} disabled={loading} />
            {errors.brand && <span className="error">{errors.brand}</span>}
          </div>

          <div className="form-group">
            <label>Model *</label>
            <input type="text" name="model" value={formData.model} onChange={handleChange} disabled={loading} />
            {errors.model && <span className="error">{errors.model}</span>}
          </div>

          <div className="form-group">
            <label>Year *</label>
            <input type="number" name="year" value={formData.year} onChange={handleChange} disabled={loading} />
            {errors.year && <span className="error">{errors.year}</span>}
          </div>

          <div className="form-group">
            <label>License Plate *</label>
            <input type="text" name="licensePlate" value={formData.licensePlate} onChange={handleChange} disabled={loading} />
            {errors.licensePlate && <span className="error">{errors.licensePlate}</span>}
          </div>

          <div className="form-group">
            <label>Price Per Day *</label>
            <input type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} disabled={loading} />
            {errors.pricePerDay && <span className="error">{errors.pricePerDay}</span>}
          </div>

          <div className="form-group">
            <label>Seats</label>
            <input type="number" name="seats" value={formData.seats} onChange={handleChange} disabled={loading} />
          </div>

          <div className="form-group">
            <label>Transmission</label>
            <select name="transmission" value={formData.transmission} onChange={handleChange} disabled={loading}>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          <div className="form-group">
            <label>Fuel Type</label>
            <select name="fuelType" value={formData.fuelType} onChange={handleChange} disabled={loading}>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Features (comma-separated)</label>
            <textarea name="features" value={formData.features} onChange={handleChange} disabled={loading} rows="3" />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange} disabled={loading}>
              <option value="Available">Available</option>
              <option value="Rented">Rented</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange} disabled={loading}>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Luxury">Luxury</option>
              <option value="Sports">Sports</option>
              <option value="Van">Van</option>
            </select>
          </div>

          <div className="form-group">
            <label>Color</label>
            <input type="text" name="color" value={formData.color} onChange={handleChange} disabled={loading} />
          </div>

          <div className="form-group">
            <label>Mileage</label>
            <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} disabled={loading} />
          </div>

          <div className="form-group full-width">
            <label>Car Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                setFormData(prev => ({ ...prev, image: file }));
              }}
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel} disabled={loading}>Cancel</button>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? (initialData ? 'Updating...' : 'Adding...') : (initialData ? 'Update Car' : 'Add Car')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCarForm;