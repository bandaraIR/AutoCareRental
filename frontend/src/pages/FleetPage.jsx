// pages/FleetPage.js
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Cars.css";

const FleetPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine initial category from navigation state
  const getInitialCategory = () => {
    const type = location.state?.searchData?.vehicleType;
    if (type === 'vans') return 'Van';
    if (type === 'SUV') return 'SUV';
    if (type === 'cars') return 'Cars';
    return 'all';
  };

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: getInitialCategory(),
    priceRange: [0, 50000],
    sortBy: "featured",
  });

  // Update filters if navigation state changes
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: getInitialCategory()
    }));
  }, [location.state]);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);

      // Get dates from search details or state or defaults
      const pDate = searchDetails.pickupDate;
      const rDate = searchDetails.returnDate;

      // Construct query string
      const queryString = `?pickupDate=${pDate}&returnDate=${rDate}`;

      const res = await fetch(`http://localhost:5002/api/cars${queryString}`);
      const data = await res.json();

      // show only AVAILABLE vehicles
      const availableCars = data.filter(
        (car) => car.status === "Available"
      );

      setVehicles(availableCars);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    } finally {
      setLoading(false);
    }
  };

  // Extract search details with defaults
  const searchDetails = {
    pickupLocation: location.state?.searchData?.pickupLocation || "Colombo",
    returnLocation: location.state?.searchData?.returnLocation || location.state?.searchData?.pickupLocation || "Colombo",
    pickupDate: location.state?.searchData?.pickupDate || new Date().toISOString().split('T')[0],
    pickupTime: location.state?.searchData?.pickupTime || "10:00",
    returnDate: location.state?.searchData?.returnDate || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    returnTime: location.state?.searchData?.returnTime || "10:00",
  };

  // Format date helper
  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return dateStr;
    }
  };

  const filteredVehicles = vehicles.filter((vehicle) => {
    // Category Filter
    if (filters.category !== "all") {
      if (filters.category === "Cars") {
        // "Cars" includes Sedan, Hatchback, etc. (Not Van or SUV)
        if (vehicle.category === "Van" || vehicle.category === "SUV") {
          return false;
        }
      } else if (vehicle.category !== filters.category) {
        return false;
      }
    }

    if (
      vehicle.pricePerDay < filters.priceRange[0] ||
      vehicle.pricePerDay > filters.priceRange[1]
    )
      return false;

    return true;
  });

  const sortedVehicles = [...filteredVehicles].sort((a, b) => {
    if (filters.sortBy === "price-low")
      return a.pricePerDay - b.pricePerDay;
    if (filters.sortBy === "price-high")
      return b.pricePerDay - a.pricePerDay;
    return 0;
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>Loading vehicles...</p>
      </div>
    );
  }

  return (
    <div className="fleet-container">
      <div className="fleet-main">
        {/* FILTER SIDEBAR */}
        <div className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <h4>Category</h4>
            <select
              className="filter-select"
              value={filters.category}
              onChange={(e) =>
                setFilters({ ...filters, category: e.target.value })
              }
            >
              <option value="all">All</option>
              <option value="Cars">Cars (Sedan/Hatchback)</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Van">Van</option>
            </select>
          </div>

          <div className="filter-group">
            <div className="price-range">
              <span>Price Range</span>
              <span>Rs. {filters.priceRange[0]} - Rs. {filters.priceRange[1]}</span>
            </div>
            <input
              type="range"
              min="0"
              max="50000"
              step="1000"
              value={filters.priceRange[1]}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  priceRange: [filters.priceRange[0], parseInt(e.target.value)],
                })
              }
              className="price-slider"
            />
            <div className="price-range" style={{ marginTop: '8px', fontSize: '12px', color: '#6b7280' }}>
              <span>Rs. 0</span>
              <span>Rs. 50,000</span>
            </div>
          </div>

          <div className="filter-group">
            <h4>Sort By</h4>
            <select
              className="filter-select"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters({ ...filters, sortBy: e.target.value })
              }
            >
              <option value="featured">Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
            </select>
          </div>

          <button
            className="clear-filters-btn"
            style={{ width: '100%', marginTop: '10px', background: '#374151' }}
            onClick={() => setFilters({ category: "all", priceRange: [0, 50000], sortBy: "featured" })}
          >
            Reset Filters
          </button>
        </div>

        {/* VEHICLE GRID */}
        <div className="vehicles-grid">
          {/* Reservation Summary Card */}
          <div className="reservation-summary-card">
            <div className="reservation-block">
              <span className="res-label pickup-label">PICKUP</span>
              <div className="res-date">{formatDate(searchDetails.pickupDate)}</div>
              <div className="res-location">{searchDetails.pickupLocation}</div>
              <div className="res-sub-location">Victoria, Australia</div> {/* Static for now or derive */}
              <div className="res-time">{searchDetails.pickupTime}</div>
              <div className="res-link">📍 View depots here</div>
            </div>

            <div className="res-divider">→</div>

            <div className="reservation-block">
              <span className="res-label return-label">RETURN</span>
              <div className="res-date">{formatDate(searchDetails.returnDate)}</div>
              <div className="res-location">{searchDetails.returnLocation}</div>
              <div className="res-sub-location">Victoria, Australia</div> {/* Static for now or derive */}
              <div className="res-time">{searchDetails.returnTime}</div>
              <div className="res-link">📍 View depots here</div>
            </div>

            <button className="edit-search-btn" onClick={() => navigate('/')}>
              Edit Search
            </button>
          </div>

          <h3 style={{ marginTop: '30px' }}>Available {filters.category === 'all' ? 'Vehicles' : filters.category === 'Cars' ? 'Cars' : filters.category + 's'}</h3>
          <p style={{ textAlign: 'right', color: '#6b7280', fontSize: '14px', marginTop: '-40px', marginBottom: '20px' }}>
            {sortedVehicles.length} vehicles found
          </p>

          {sortedVehicles.length === 0 ? (
            <p>No vehicles available</p>
          ) : (
            <div className="vehicles-container">
              {sortedVehicles.map((vehicle) => (
                <div key={vehicle._id} className="vehicle-card">
                  <div className="vehicle-image">
                    <img
                      src={vehicle.imageUrl || "https://via.placeholder.com/300x200"}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                    />
                  </div>

                  <div className="vehicle-content">
                    <div className="vehicle-header">
                      <span className="vehicle-brand">{vehicle.brand}</span>
                      <h3>{vehicle.model}</h3>
                      <span className="vehicle-year">{vehicle.year}</span>
                    </div>

                    <div className="vehicle-features">
                      <div className="feature-item" title="Seats">
                        <span className="feature-icon">👥</span> {vehicle.seats}
                      </div>
                      <div className="feature-item" title="Transmission">
                        <span className="feature-icon">⚙️</span> {vehicle.transmission === 'Automatic' ? 'Auto' : 'Manual'}
                      </div>
                      <div className="feature-item" title="Fuel">
                        <span className="feature-icon">⛽</span> {vehicle.fuelType}
                      </div>
                    </div>

                    <div className="vehicle-footer">
                      <div className="daily-rate">
                        <strong>Rs. {vehicle.pricePerDay.toLocaleString()}</strong>
                        <span className="rate-label"> / Day</span>
                      </div>

                      <button
                        className="select-btn"
                        onClick={() =>
                          navigate("/booking-summary", {
                            state: {
                              vehicle,
                              searchDetails
                            },
                          })
                        }
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FleetPage;