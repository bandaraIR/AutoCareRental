import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./PaymentStatus.css";

const PaymentCancel = () => {
    const [searchParams] = useSearchParams();
    const bookingId = searchParams.get("bookingId");

    return (
        <div className="payment-status-container">
            <div className="payment-status-card cancel">
                <h1>Payment Canceled</h1>
                <p>Your payment was canceled. You can try again whenever you're ready.</p>
                {bookingId && (
                    <p className="payment-ref">Booking Reference: {bookingId}</p>
                )}
                <div className="payment-actions">
                    <Link to="/cars" className="payment-btn primary">Try Again</Link>
                    <Link to="/" className="payment-btn secondary">Back to Home</Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentCancel;
