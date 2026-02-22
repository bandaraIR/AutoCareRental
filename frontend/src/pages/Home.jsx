// components/Home.js
import React, { useState, useEffect } from 'react';
import { Car, Truck, Check, Van } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAllLocations } from '../services/locationService';
import './Home.css';
import slmap from '../assets/slmap.png';

const VroomHomepage = () => {
  const [activeTab, setActiveTab] = useState('cars');
  const [returnDifferent, setReturnDifferent] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [returnLocation, setReturnLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('2025-12-22');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnDate, setReturnDate] = useState('2025-12-25');
  const [returnTime, setReturnTime] = useState('10:00');
  const [passengers, setPassengers] = useState('7 passengers');
  const [suvType, setSuvType] = useState('Compact SUV');
  const [driveType, setDriveType] = useState('2WD (Two-Wheel Drive)');
  const [locations, setLocations] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const data = await getAllLocations();
      const activeLocations = data.filter(loc => loc.status === 'active');

      // Add special airport option if not already present
      const airportName = "Colombo Airport (BIA)";
      if (!activeLocations.find(loc => loc.name === airportName)) {
        activeLocations.unshift({ _id: 'special-airport', name: airportName });
      }

      setLocations(activeLocations);
      // Set default location if available
      if (activeLocations.length > 0) {
        setPickupLocation(activeLocations[0].name);
        setReturnLocation(activeLocations[0].name);
      }
    } catch (err) {
      console.error('Failed to fetch locations', err);
    }
  };

  const renderAirportWarning = (location) => {
    if (location === "Colombo Airport (BIA)") {
      return (
        <div style={{
          fontSize: '0.75rem',
          color: '#eab308',
          marginTop: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          ⚠️ Additional fee will be charged for airport delivery
        </div>
      );
    }
    return null;
  };

  const vehicleTypes = [
    { id: 'cars', title: 'Cars', icon: <Car size={20} /> },
    { id: 'vans', title: 'Vans', icon: <Van size={20} /> },
    { id: 'SUV', title: 'SUV', icon: <Truck size={20} /> }
  ];

  const provinces = [
    'Western Province',
    'Central Province',
    'Southern Province',
    'Northern Province',
    'Eastern Province',
    'North Western Province',
    'North Central Province',
    'Uva Province',
    'Sabaragamuwa Province'
  ];

  const handleSearch = () => {
    // Prepare search data based on active tab
    const searchData = {
      pickupLocation: pickupLocation || 'Colombo',
      returnLocation: returnDifferent ? returnLocation : (pickupLocation || 'Colombo'),
      pickupDate,
      returnDate,
      pickupTime,
      returnTime,
      vehicleType: activeTab,
      ...(activeTab === 'vans' && { passengers }),
      ...(activeTab === 'SUV' && {
        suvType,
        driveType
      })
    };

    // Navigate to fleet page with search data
    navigate('/cars', {
      state: {
        searchData,
        title: `Available ${activeTab === 'cars' ? 'Cars' : activeTab === 'vans' ? 'Vans' : 'SUVs'}`
      }
    });
  };

  // Render Cars UI
  const renderCarsUI = () => (
    <div>
      {/* TOP SECTION - Original Homepage */}
      <div className="vroom-container">
        <main className="vroom-main">
          {/* Vehicle Type Tabs */}
          <div className="vroom-tabs">
            {vehicleTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`vroom-tab ${activeTab === type.id ? 'vroom-tab-active' : 'vroom-tab-inactive'} ${activeTab === type.id ? `vroom-tab-${type.id}` : ''}`}
              >
                {type.icon}
                <span className="vroom-tab-text">{type.title}</span>
              </button>
            ))}
          </div>

          {/* Search Form Card */}
          <div className="vroom-search-card">
            <div className="vroom-search-header">
              <label className="vroom-checkbox-label">
                <input
                  type="checkbox"
                  checked={returnDifferent}
                  onChange={(e) => setReturnDifferent(e.target.checked)}
                  className="vroom-checkbox"
                />
                <span className="vroom-checkbox-text">Return to a different location</span>
              </label>
              <div className="vroom-spacer"></div>
              <select className="vroom-select">
                <option>I live in Sri Lanka</option>
              </select>
              <select className="vroom-select">
                <option>Age 21 - 25</option>
                <option>Age 26 - 30</option>
                <option>Age 31 - 35</option>
              </select>
            </div>

            <div>
              <div className={`vroom-form-grid ${returnDifferent ? 'vroom-form-grid-6' : 'vroom-form-grid-5'}`}>
                <div className="vroom-form-field">
                  <label className="vroom-label">Pickup from</label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="vroom-input"
                    required
                  >
                    <option value="" disabled>Select pickup location</option>
                    {locations.map(loc => (
                      <option key={loc._id} value={loc.name}>{loc.name}</option>
                    ))}
                  </select>
                  {renderAirportWarning(pickupLocation)}
                </div>

                {returnDifferent && (
                  <div className="vroom-form-field">
                    <label className="vroom-label">Return to</label>
                    <select
                      value={returnLocation}
                      onChange={(e) => setReturnLocation(e.target.value)}
                      className="vroom-input"
                      required
                    >
                      <option value="" disabled>Select return location</option>
                      {locations.map(loc => (
                        <option key={loc._id} value={loc.name}>{loc.name}</option>
                      ))}
                    </select>
                    {renderAirportWarning(returnLocation)}
                  </div>
                )}

                <div className="vroom-form-field">
                  <label className="vroom-label">Pickup on</label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="vroom-input"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Time</label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="vroom-input"
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Return on</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="vroom-input"
                    min={pickupDate}
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Time</label>
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="vroom-input"
                    required
                  />
                </div>
              </div>

              <button onClick={handleSearch} className="vroom-search-button">
                Search Cars
              </button>
            </div>
          </div>

          {/* Tagline with Check Icon */}
          <div className="vroom-tagline">
            <div className="vroom-check-icon">
              <Check size={20} />
            </div>
            <h2 className="vroom-tagline-text">Book today, pay later, free cancellation</h2>
          </div>

          {/* Hero Text */}
          <div className="vroom-hero-text">
            <h1 className="vroom-hero-title">
              The easiest way to search,<br />
              compare and book a car<br />
              hire in Sri Lanka
            </h1>
          </div>

          {/* Statistics */}
          <div className="vroom-stats-card">
            <div className="vroom-stats-container">
              <div className="vroom-stat">
                <div className="vroom-stat-header">
                  <span className="vroom-stat-value">4.8</span>
                  <div className="vroom-stars">★★★★★</div>
                </div>
                <p className="vroom-stat-label">From 105,674 total reviews</p>
              </div>

              <div className="vroom-stat vroom-stat-border">
                <div className="vroom-stat-value">4,195,493</div>
                <p className="vroom-stat-label">Bookings & counting</p>
              </div>

              <div className="vroom-stat vroom-stat-border">
                <div className="vroom-stat-value">2001</div>
                <p className="vroom-stat-label">Trusted since</p>
              </div>
            </div>
          </div>
        </main>
      </div >

      {/* BOTTOM SECTION - Location Section */}
      < div className="location-section" >
        <div className="location-container">
          {/* Left Content */}
          <div className="location-content">
            <h2 className="location-title">
              Where in <span className="location-highlight">Sri Lanka</span> would you like to rent a car?
            </h2>

            <p className="location-description">
              You can rent a hire car from locations across Sri Lanka — even picking up your car in one location <span className="location-link">and dropping it off in another</span> — and VroomVroomVroom allows you to search for a rental car from hundreds of destinations right across the country. An important note to keep in mind is that not all companies allow their vehicle to be taken out of the province, so if you are planning <span className="location-link">an inter-province road trip</span>, be sure to read the Terms and Conditions carefully.
            </p>

            {/* Province Buttons */}
            <div className="province-buttons">
              {provinces.map((province, index) => (
                <button
                  key={index}
                  className="province-btn"
                  onClick={() => {
                    setPickupLocation(province);
                    setReturnLocation(province);
                  }}
                >
                  {province}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Sri Lanka Map Image */}
          <div className="map-container">
            <div className="map-image-wrapper">
              <img
                src={slmap}
                alt="Sri Lanka Map"
                className="sri-lanka-map-img"
              />
            </div>
          </div>
        </div>
      </div >
    </div >
  );

  // Render Vans UI
  const renderVansUI = () => (
    <div>
      <div className="vroom-container vans-container">
        <main className="vroom-main">
          {/* Vehicle Type Tabs */}
          <div className="vroom-tabs">
            {vehicleTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`vroom-tab ${activeTab === type.id ? 'vroom-tab-active' : 'vroom-tab-inactive'} ${activeTab === type.id ? `vroom-tab-${type.id}` : ''}`}
              >
                {type.icon}
                <span className="vroom-tab-text">{type.title}</span>
              </button>
            ))}
          </div>
          {/* Vans Search Card */}
          <div className="vroom-search-card vans-search-card">
            <div className="vroom-search-header">
              <label className="vroom-checkbox-label">
                <input
                  type="checkbox"
                  checked={returnDifferent}
                  onChange={(e) => setReturnDifferent(e.target.checked)}
                  className="vroom-checkbox"
                />
                <span className="vroom-checkbox-text">Return to a different location</span>
              </label>
            </div>

            <div>
              <div className={`vroom-form-grid ${returnDifferent ? 'vroom-form-grid-6' : 'vroom-form-grid-5'}`}>
                <div className="vroom-form-field">
                  <label className="vroom-label">Pickup from</label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="vroom-input"
                    required
                  >
                    <option value="" disabled>Select pickup location</option>
                    {locations.map(loc => (
                      <option key={loc._id} value={loc.name}>{loc.name}</option>
                    ))}
                  </select>
                  {renderAirportWarning(pickupLocation)}
                </div>

                {returnDifferent && (
                  <div className="vroom-form-field">
                    <label className="vroom-label">Return to</label>
                    <select
                      value={returnLocation}
                      onChange={(e) => setReturnLocation(e.target.value)}
                      className="vroom-input"
                      required
                    >
                      <option value="" disabled>Select return location</option>
                      {locations.map(loc => (
                        <option key={loc._id} value={loc.name}>{loc.name}</option>
                      ))}
                    </select>
                    {renderAirportWarning(returnLocation)}
                  </div>
                )}

                <div className="vroom-form-field">
                  <label className="vroom-label">Pickup on</label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="vroom-input"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Time</label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="vroom-input"
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Return on</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="vroom-input"
                    min={pickupDate}
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Time</label>
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="vroom-input"
                    required
                  />
                </div>
              </div>

              <div className="vroom-form-field">
                <label className="vroom-label">Number of Passengers</label>
                <select
                  className="vroom-input"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                >
                  <option>7 passengers</option>
                  <option>9 passengers</option>
                  <option>12 passengers</option>
                  <option>15 passengers</option>
                </select>
              </div>

              <button onClick={handleSearch} className="vroom-search-button vans-search-button">
                Search Vans
              </button>
            </div>
          </div>

          {/* Vans Tagline */}
          <div className="vroom-tagline">
            <div className="vroom-check-icon">
              <Check size={20} />
            </div>
            <h2 className="vroom-tagline-text">Free cancellation • No hidden fees • Best prices</h2>
          </div>
          {/* Vans Hero Section */}
          <div className="vans-hero">
            <h1 className="vans-hero-title">
              Perfect Vans for<br />
              Your Group Travel<br />
              in Sri Lanka
            </h1>
            <p className="vans-hero-subtitle">
              Spacious, comfortable, and reliable vans for families and groups
            </p>
          </div>
        </main>
      </div >

      {/* Popular Van Routes Section */}
      < div className="location-section vans-routes-section" >
        <div className="location-container">
          <div className="location-content">
            <h2 className="location-title">
              Popular <span className="location-highlight">Van Routes</span> in Sri Lanka
            </h2>

            <p className="location-description">
              Whether you're planning a family vacation, group tour, or corporate event, our vans are perfect for exploring Sri Lanka's beautiful destinations together. From Colombo to Kandy, Galle to Nuwara Eliya, we've got you covered.
            </p>

            <div className="vans-routes-grid">
              <div
                className="vans-route-card"
                onClick={() => {
                  setPickupLocation('Colombo');
                  setReturnLocation('Kandy');
                }}
              >
                <h4>Colombo → Kandy</h4>
                <p>Perfect for cultural tours</p>
              </div>
              <div
                className="vans-route-card"
                onClick={() => {
                  setPickupLocation('Colombo');
                  setReturnLocation('Galle');
                }}
              >
                <h4>Colombo → Galle</h4>
                <p>Coastal scenic route</p>
              </div>
              <div
                className="vans-route-card"
                onClick={() => {
                  setPickupLocation('Bandaranaike International Airport');
                  setReturnLocation('Colombo');
                }}
              >
                <h4>Airport → Hotels</h4>
                <p>Group transfers made easy</p>
              </div>
              <div className="vans-route-card">
                <h4>Custom Routes</h4>
                <p>Plan your own adventure</p>
              </div>
            </div>
          </div>

          <div className="map-container">
            <div className="map-image-wrapper">
              <img
                src={slmap}
                alt="Sri Lanka Map"
                className="sri-lanka-map-img"
              />
            </div>
          </div>
        </div>
      </div >
    </div >
  );

  // Render SUV UI
  const renderSUVUI = () => (
    <div>
      <div className="vroom-container suv-container">
        <main className="vroom-main">
          {/* Vehicle Type Tabs */}
          <div className="vroom-tabs">
            {vehicleTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`vroom-tab ${activeTab === type.id ? 'vroom-tab-active' : 'vroom-tab-inactive'} ${activeTab === type.id ? `vroom-tab-${type.id}` : ''}`}
              >
                {type.icon}
                <span className="vroom-tab-text">{type.title}</span>
              </button>
            ))}
          </div>
          {/* SUV Search Card */}
          <div className="vroom-search-card suv-search-card">
            <div className="vroom-search-header">
              <label className="vroom-checkbox-label">
                <input
                  type="checkbox"
                  checked={returnDifferent}
                  onChange={(e) => setReturnDifferent(e.target.checked)}
                  className="vroom-checkbox suv-checkbox"
                />
                <span className="vroom-checkbox-text">Return to a different location</span>
              </label>
            </div>

            <div>
              <div className={`vroom-form-grid ${returnDifferent ? 'vroom-form-grid-6' : 'vroom-form-grid-5'}`}>
                <div className="vroom-form-field">
                  <label className="vroom-label">Pickup from</label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="vroom-input"
                    required
                  >
                    <option value="" disabled>Select pickup location</option>
                    {locations.map(loc => (
                      <option key={loc._id} value={loc.name}>{loc.name}</option>
                    ))}
                  </select>
                  {renderAirportWarning(pickupLocation)}
                </div>

                {returnDifferent && (
                  <div className="vroom-form-field">
                    <label className="vroom-label">Return to</label>
                    <select
                      value={returnLocation}
                      onChange={(e) => setReturnLocation(e.target.value)}
                      className="vroom-input"
                      required
                    >
                      <option value="" disabled>Select return location</option>
                      {locations.map(loc => (
                        <option key={loc._id} value={loc.name}>{loc.name}</option>
                      ))}
                    </select>
                    {renderAirportWarning(returnLocation)}
                  </div>
                )}

                <div className="vroom-form-field">
                  <label className="vroom-label">Pickup on</label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="vroom-input"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Time</label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="vroom-input"
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Return on</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="vroom-input"
                    min={pickupDate}
                    required
                  />
                </div>

                <div className="vroom-form-field">
                  <label className="vroom-label">Time</label>
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="vroom-input"
                    required
                  />
                </div>
              </div>

              <div className="suv-options-grid">
                <div className="vroom-form-field">
                  <label className="vroom-label">SUV Type</label>
                  <select
                    className="vroom-input"
                    value={suvType}
                    onChange={(e) => setSuvType(e.target.value)}
                  >
                    <option>Compact SUV</option>
                    <option>Mid-Size SUV</option>
                    <option>Full-Size SUV</option>
                    <option>Luxury SUV</option>
                  </select>
                </div>
                <div className="vroom-form-field">
                  <label className="vroom-label">Drive Type</label>
                  <select
                    className="vroom-input"
                    value={driveType}
                    onChange={(e) => setDriveType(e.target.value)}
                  >
                    <option>2WD (Two-Wheel Drive)</option>
                    <option>4WD (Four-Wheel Drive)</option>
                    <option>AWD (All-Wheel Drive)</option>
                  </select>
                </div>
              </div>
              <button onClick={handleSearch} className="vroom-search-button suv-search-button">
                Find SUVs
              </button>
            </div>
          </div>

          {/* SUV Tagline */}
          <div className="vroom-tagline">
            <div className="vroom-check-icon suv-check-icon">
              <Check size={20} />
            </div>
            <h2 className="vroom-tagline-text">Premium SUVs • Full Insurance • 24/7 Support</h2>
          </div>
          {/* SUV Hero Section */}
          <div className="suv-hero">
            <h1 className="suv-hero-title">
              Conquer Any Terrain<br />
              with Our Premium SUVs
            </h1>
            <p className="suv-hero-subtitle">
              Power, comfort, and capability for your Sri Lankan adventure
            </p>
          </div>
        </main>
      </div>

      {/* Popular SUV Destinations Section */}
      <div className="location-section suv-destinations-section">
        <div className="location-container">
          <div className="location-content">
            <h2 className="location-title">
              Epic <span className="suv-highlight">SUV Adventures</span> Await
            </h2>

            <p className="location-description">
              Take your SUV to Sri Lanka's most breathtaking destinations. From mountain roads to coastal highways, our SUVs are built for every journey. Experience the freedom of the open road with power, comfort, and safety.
            </p>

            <div className="suv-destinations-grid">
              <div
                className="suv-destination-card"
                onClick={() => {
                  setPickupLocation('Nuwara Eliya');
                  setReturnLocation('Ella');
                }}
              >
                <div className="suv-dest-icon">🏔️</div>
                <h4>Hill Country</h4>
                <p>Nuwara Eliya, Ella, Horton Plains</p>
              </div>
              <div
                className="suv-destination-card"
                onClick={() => {
                  setPickupLocation('Galle');
                  setReturnLocation('Mirissa');
                }}
              >
                <div className="suv-dest-icon">🏖️</div>
                <h4>Southern Coast</h4>
                <p>Galle, Mirissa, Tangalle</p>
              </div>
              <div
                className="suv-destination-card"
                onClick={() => {
                  setPickupLocation('Yala National Park');
                  setReturnLocation('Udawalawe');
                }}
              >
                <div className="suv-dest-icon">🐘</div>
                <h4>Wildlife Parks</h4>
                <p>Yala, Udawalawe, Wilpattu</p>
              </div>
              <div
                className="suv-destination-card"
                onClick={() => {
                  setPickupLocation('Anuradhapura');
                  setReturnLocation('Sigiriya');
                }}
              >
                <div className="suv-dest-icon">🏛️</div>
                <h4>Cultural Triangle</h4>
                <p>Anuradhapura, Sigiriya, Polonnaruwa</p>
              </div>
              <div
                className="suv-destination-card"
                onClick={() => {
                  setPickupLocation('Trincomalee');
                  setReturnLocation('Arugam Bay');
                }}
              >
                <div className="suv-dest-icon">🌊</div>
                <h4>East Coast</h4>
                <p>Trincomalee, Arugam Bay</p>
              </div>
              <div
                className="suv-destination-card"
                onClick={() => {
                  setPickupLocation('Adam\'s Peak');
                  setReturnLocation('Adam\'s Peak');
                }}
              >
                <div className="suv-dest-icon">🌄</div>
                <h4>Adam's Peak</h4>
                <p>Sacred mountain pilgrimage</p>
              </div>
            </div>
          </div>

          <div className="map-container">
            <div className="map-image-wrapper">
              <img
                src={slmap}
                alt="Sri Lanka Map"
                className="sri-lanka-map-img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {activeTab === 'vans' ? renderVansUI() : activeTab === 'SUV' ? renderSUVUI() : renderCarsUI()}
    </>
  );
};

export default VroomHomepage;