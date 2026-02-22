// components/admin/CarList.js
import { FaGasPump, FaCogs, FaUsers, FaEdit, FaTrash } from 'react-icons/fa';
import './CarList.css';

const CarList = ({ cars, onEdit, onDelete, loading }) => {
  const getStatusBadge = (status) => {
    const statusClasses = {
      'Available': 'status-available',
      'Rented': 'status-rented',
      'Maintenance': 'status-maintenance',
      'Unavailable': 'status-unavailable'
    };
    return <span className={`status-badge ${statusClasses[status] || ''}`}>{status}</span>;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!cars || cars.length === 0) {
    return (
      <div className="no-cars">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#e0e0e0" strokeWidth="2">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-6-7-6-7 6-7 6-2.7.6-3.5 1.1C.7 11.3 0 12.1 0 13v3c0 .6.4 1 1 1h2"></path>
          <circle cx="7" cy="17" r="2"></circle>
          <circle cx="17" cy="17" r="2"></circle>
        </svg>
        <h3>No cars found</h3>
        <p>Start by adding your first car to the inventory</p>
      </div>
    );
  }

  return (
    <div className="car-list">
      <div className="car-grid">
        {cars.map(car => (
          <div key={car._id || car.id} className="car-card">
            <div className="car-image-container">
              {car.imageUrl ? (
                <img
                  src={car.imageUrl}
                  alt={`${car.brand} ${car.model}`}
                  className="car-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                  }}
                />
              ) : (
                <div className="no-image-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-6-7-6-7 6-7 6-2.7.6-3.5 1.1C.7 11.3 0 12.1 0 13v3c0 .6.4 1 1 1h2"></path>
                  </svg>
                </div>
              )}
              <div className="car-overlay"></div>
              {getStatusBadge(car.status)}
            </div>

            <div className="car-details">
              <div className="car-header">
                <div className="car-title-group">
                  <h3 className="car-brand">{car.brand} {car.model}</h3>
                  <div className="car-category">{car.year} • {car.category}</div>
                </div>
                <div className="car-price-compact">
                  <span className="price-amount">LKR {car.pricePerDay?.toLocaleString()}</span>
                  <span className="price-unit">/day</span>
                </div>
              </div>

              <div className="car-specs-compact">
                <div className="spec-icon-item" title="Transmission">
                  <FaCogs size={14} />
                  <span>{car.transmission}</span>
                </div>
                <div className="spec-icon-item" title="Fuel Type">
                  <FaGasPump size={14} />
                  <span>{car.fuelType}</span>
                </div>
                <div className="spec-icon-item" title="Seats">
                  <FaUsers size={14} />
                  <span>{car.seats}</span>
                </div>
              </div>

              <div className="car-info-row">
                <span className="info-pill">{car.licensePlate}</span>
                {car.mileage > 0 && <span>{car.mileage.toLocaleString()} km</span>}
              </div>

              <div className="car-actions">
                <button className="action-btn btn-edit" onClick={() => onEdit(car)}>
                  <FaEdit /> Edit
                </button>
                <button className="action-btn btn-delete" onClick={() => onDelete(car)}>
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarList;