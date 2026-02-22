import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import "./Rentals.css";

function Rentals() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate('/login'); // Redirect if not logged in
        return;
      }

      setLoading(true);
      const res = await API.get("/bookings/my-bookings");
      // Filter out cancelled bookings as per user request
      const activeBookings = res.data.filter(b => b.status !== 'cancelled');
      setBookings(activeBookings);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("Failed to load your reservations.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) return;

    try {
      await API.patch(`/bookings/${bookingId}/cancel`);
      alert("Booking cancelled successfully.");
      // Refresh list
      fetchBookings();
    } catch (err) {
      console.error("Cancellation failed:", err);
      alert("Failed to cancel booking. Please try again.");
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  if (loading) return <div className="rentals-container"><p>Loading your reservations...</p></div>;
  if (error) return <div className="rentals-container"><p style={{ color: 'red' }}>{error}</p></div>;

  return (
    <div className="rentals-container">
      <div className="rentals-header">
        <h1>My Reservations</h1>
      </div>

      {bookings.length === 0 ? (
        <div className="no-rentals">
          <p>You haven't made any bookings yet.</p>
          <Link to="/cars" className="browse-btn">Browse Vehicles</Link>
        </div>
      ) : (
        <div className="rentals-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="rental-card">
              <div className="rental-image-wrapper">
                {booking.vehicleId ? (
                  <img
                    src={booking.vehicleId.imageUrl || "https://via.placeholder.com/150"}
                    alt={booking.vehicleId.model}
                    className="rental-image"
                  />
                ) : (
                  <div style={{ color: '#ccc' }}>Vehicle Unavailable</div>
                )}

              </div>

              <div className="rental-info">
                <div className="rental-header">
                  <div>
                    <h3 className="vehicle-name">
                      {booking.vehicleId ? `${booking.vehicleId.brand} ${booking.vehicleId.model}` : "Unknown Vehicle"}
                    </h3>
                    <p className="booking-ref">Ref: {booking._id}</p>
                  </div>
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="rental-details-grid">
                  <div className="detail-col">
                    <h4>Pickup</h4>
                    <p>{formatDate(booking.pickupDate)}</p>
                    <p style={{ fontWeight: 400, fontSize: '0.85rem' }}>{booking.pickupLocation}</p>
                  </div>
                  <div className="detail-col">
                    <h4>Return</h4>
                    <p>{formatDate(booking.returnDate)}</p>
                    <p style={{ fontWeight: 400, fontSize: '0.85rem' }}>{booking.returnLocation}</p>
                  </div>
                  <div className="detail-col">
                    <h4>Total</h4>
                    <p>Rs. {booking.totalPrice?.toLocaleString()}</p>
                  </div>
                </div>

                <div className="rental-actions">
                  {booking.status === 'confirmed' && (
                    <button
                      className="cancel-btn"
                      onClick={() => handleCancel(booking._id)}
                    >
                      Cancel Reservation
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Rentals;