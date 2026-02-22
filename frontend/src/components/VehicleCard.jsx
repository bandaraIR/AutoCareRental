import React from 'react';
import {
  FaGasPump,
  FaCogs,
  FaUsers,
  FaStar,
  FaCar,
  FaArrowRight,
  FaMapMarkerAlt
} from 'react-icons/fa';
import './VehicleCard.css';

const VehicleCard = ({ vehicle, onClick }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        color={i < Math.floor(rating) ? '#FFD700' : '#e4e5e9'}
        size={14}
      />
    ));
  };

  return (
    <div className="vehicle-card" onClick={() => onClick(vehicle)}>
      <div className="vehicle-image-container">
        <img
          src={vehicle.imageUrl}
          alt={vehicle.fullName}
          className="vehicle-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
          }}
        />
        <div className="vehicle-badges">
          {vehicle.year && (
            <div className="status-badge">
              {vehicle.year}
            </div>
          )}
          {vehicle.location?.city && (
            <div className="status-badge">
              <FaMapMarkerAlt size={10} />
              {vehicle.location.city}
            </div>
          )}
        </div>
        <div className="vehicle-overlay"></div>
      </div>

      <div className="vehicle-content">
        <div className="vehicle-header">
          <div>
            <span className="vehicle-category">{vehicle.category}</span>
            <h3 className="vehicle-name">{vehicle.fullName}</h3>
          </div>
          <div className="vehicle-price-container">
            <span className="vehicle-price">{formatPrice(vehicle.pricePerDay)}</span>
            <span className="price-period">/ day</span>
          </div>
        </div>

        <div className="vehicle-specs">
          <div className="vehicle-spec" title="Type">
            <FaCar />
            <span>{vehicle.type}</span>
          </div>
          <div className="vehicle-spec" title="Fuel Type">
            <FaGasPump />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="vehicle-spec" title="Transmission">
            <FaCogs />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="vehicle-spec" title="Seats">
            <FaUsers />
            <span>{vehicle.seats}</span>
          </div>
        </div>

        <div className="divider"></div>

        {vehicle.features && vehicle.features.length > 0 && (
          <div className="vehicle-features-list">
            {vehicle.features.slice(0, 3).map((feature, index) => (
              <span key={index} className="feature-pill">
                {feature}
              </span>
            ))}
            {vehicle.features.length > 3 && (
              <span className="feature-pill">+{vehicle.features.length - 3}</span>
            )}
          </div>
        )}

        <div className="card-footer">
          <div className="rating-container">
            <FaStar color="#FFD700" size={16} />
            <span className="rating-score">{vehicle.rating?.toFixed(1) || 'N/A'}</span>
          </div>

          <button className="btn-view-details">
            Book Now <FaArrowRight className="btn-arrow" size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;