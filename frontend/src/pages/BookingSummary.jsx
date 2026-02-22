// pages/BookingSummary.js
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookingSummary.css";

const BookingSummary = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { vehicle, searchDetails } = location.state || {}; // Access passed data

    const [userDetails, setUserDetails] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        comments: ""
    });
    const [isProcessing, setIsProcessing] = useState(false);

    // Calculate Duration and Total Price
    const [pricing, setPricing] = useState({
        duration: 0,
        dailyRate: 0,
        airportFee: 0,
        total: 0
    });

    useEffect(() => {
        if (!vehicle || !searchDetails) {
            // Redirect to home if accessed directly without state
            navigate('/');
            return;
        }

        const start = new Date(searchDetails.pickupDate);
        const end = new Date(searchDetails.returnDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1; // Minimum 1 day

        const rate = Number(vehicle.pricePerDay);

        // Calculate Airport Fees
        let extraFee = 0;
        if (searchDetails.pickupLocation?.toLowerCase().includes('airport')) {
            extraFee += 2500;
        }
        if (searchDetails.returnLocation?.toLowerCase().includes('airport')) {
            extraFee += 2500;
        }

        const total = (diffDays * rate) + extraFee;

        setPricing({
            duration: diffDays,
            dailyRate: rate,
            airportFee: extraFee,
            total: total
        });
    }, [vehicle, searchDetails, navigate]);

    if (!vehicle || !searchDetails) return null;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleConfirmBooking = async () => {
        if (!userDetails.firstName || !userDetails.lastName || !userDetails.email || !userDetails.phone) {
            alert("Please fill in all required driver information fields.");
            return;
        }

        if (isProcessing) return;

        try {
            setIsProcessing(true);
            // Check for logged-in user
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : null;

            const bookingData = {
                vehicleId: vehicle._id, // Ensure this maps to vehicleId
                userId: user ? user.id : null, // Pass user ID if logged in
                pickupDate: searchDetails.pickupDate,
                returnDate: searchDetails.returnDate,
                pickupLocation: searchDetails.pickupLocation,
                returnLocation: searchDetails.returnLocation,
                pickupTime: searchDetails.pickupTime,
                returnTime: searchDetails.returnTime,
                totalPrice: pricing.total,
                guestDetails: userDetails
            };

            const res = await fetch('http://localhost:5002/api/payments/create-checkout-session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingData)
            });

            const data = await res.json();

            if (data.success) {
                window.location.href = data.url;
            } else {
                alert(`Booking Failed: ${data.message}`);
                setIsProcessing(false);
            }

        } catch (error) {
            console.error("Booking Error", error);
            alert("An error occurred while processing your booking.");
            setIsProcessing(false);
        }
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        <div className="booking-summary-container">
            <h1 className="page-title">Finalize Your Booking</h1>

            <div className="booking-content">
                {/* Left Column: Details */}
                <div className="booking-details-col">

                    {/* 1. Vehicle Snapshot */}
                    <div className="section-card vehicle-snapshot">
                        <div className="snapshot-image">
                            <img
                                src={vehicle.imageUrl || "https://via.placeholder.com/300x200"}
                                alt={`${vehicle.brand} ${vehicle.model}`}
                            />
                        </div>
                        <div className="snapshot-info">
                            <div className="snapshot-header">
                                <span className="brand-label">{vehicle.brand}</span>
                                <h2>{vehicle.model} <span className="year-label">{vehicle.year}</span></h2>
                            </div>

                            <div className="specs-grid">
                                <div className="spec-item">
                                    <span className="spec-icon">🏎️</span>
                                    <span>{vehicle.transmission}</span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-icon">⛽</span>
                                    <span>{vehicle.fuelType}</span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-icon">👥</span>
                                    <span>{vehicle.seats} Seats</span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-icon">🛣️</span>
                                    <span>Unlimited Mileage</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. Driver Details Form */}
                    <div className="section-card driver-details">
                        <h3 className="section-title">Driver Information</h3>

                        <div className="form-grid">
                            <div className="form-group">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={userDetails.firstName}
                                    onChange={handleInputChange}
                                    placeholder="Enter first name"
                                    className="modern-input"
                                />
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={userDetails.lastName}
                                    onChange={handleInputChange}
                                    placeholder="Enter last name"
                                    className="modern-input"
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={userDetails.email}
                                    onChange={handleInputChange}
                                    placeholder="name@example.com"
                                    className="modern-input"
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={userDetails.phone}
                                    onChange={handleInputChange}
                                    placeholder="+94 77 123 4567"
                                    className="modern-input"
                                />
                            </div>
                            <div className="form-group full-width">
                                <label>Special Requests (Optional)</label>
                                <textarea
                                    name="comments"
                                    value={userDetails.comments}
                                    onChange={handleInputChange}
                                    placeholder="Any specific requirements?"
                                    className="modern-input modern-textarea"
                                    rows="3"
                                ></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Order Summary (Sticky) */}
                <div className="booking-summary-sidebar">
                    <div className="summary-card">
                        <h3 className="summary-title">Order Summary</h3>

                        <div className="timeline-view">
                            <div className="timeline-point">
                                <div className="point-dot"></div>
                                <div className="point-content">
                                    <span className="point-label">Pick-up</span>
                                    <strong className="point-date">{formatDate(searchDetails.pickupDate)}</strong>
                                    <span className="point-time">{searchDetails.pickupTime}</span>
                                    <span className="point-loc">{searchDetails.pickupLocation}</span>
                                </div>
                            </div>
                            <div className="timeline-line"></div>
                            <div className="timeline-point">
                                <div className="point-dot return"></div>
                                <div className="point-content">
                                    <span className="point-label">Return</span>
                                    <strong className="point-date">{formatDate(searchDetails.returnDate)}</strong>
                                    <span className="point-time">{searchDetails.returnTime}</span>
                                    <span className="point-loc">{searchDetails.returnLocation}</span>
                                </div>
                            </div>
                        </div>

                        <div className="divider"></div>

                        <div className="cost-breakdown">
                            <div className="cost-row">
                                <span>Rate (x{pricing.duration} Days)</span>
                                <span>Rs. {(pricing.dailyRate * pricing.duration).toLocaleString()}</span>
                            </div>
                            {pricing.airportFee > 0 && (
                                <div className="cost-row">
                                    <span>Airport Fee (Pickup/Return)</span>
                                    <span>Rs. {pricing.airportFee.toLocaleString()}</span>
                                </div>
                            )}
                            <div className="cost-row">
                                <span>Taxes & Fees</span>
                                <span>Rs. 0</span>
                            </div>
                            <div className="cost-row total">
                                <span>Total Amount</span>
                                <span className="total-price">Rs. {pricing.total.toLocaleString()}</span>
                            </div>
                        </div>

                        <button className="confirm-btn-lg" onClick={handleConfirmBooking} disabled={isProcessing}>
                            {isProcessing ? "Redirecting to Payment..." : "Confirm & Pay"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSummary;
