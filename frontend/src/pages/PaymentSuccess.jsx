import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./PaymentStatus.css";

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const bookingId = searchParams.get("bookingId");

    return (
        <div className="payment-status-container">
            <div className="payment-status-card success">
                <h1>Payment Successful</h1>
                <p>Your payment is complete and your booking is being confirmed.</p>
                {bookingId && (
                    <p className="payment-ref">Booking Reference: {bookingId}</p>
                )}
                <div className="payment-actions">
                    <Link to="/rentals" className="payment-btn primary">View My Rentals</Link>
                    <Link to="/" className="payment-btn secondary">Back to Home</Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
