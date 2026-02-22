import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCars } from "../../services/carService";
import './AdminDashboard.css';
import LocationManager from '../../components/admin/LocationManager';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('today');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const carsData = await getAllCars();
      setCars(carsData);

      // Mock recent bookings data
      const mockBookings = [
        {
          id: "1",
          userName: "John Doe",
          carName: "Tesla Model 3",
          startDate: "2024-01-15",
          endDate: "2024-01-20",
          totalPrice: 750,
          status: "Confirmed"
        },
        {
          id: "2",
          userName: "Jane Smith",
          carName: "BMW X5",
          startDate: "2024-01-18",
          endDate: "2024-01-25",
          totalPrice: 1200,
          status: "Pending"
        },
        {
          id: "3",
          userName: "Robert Johnson",
          carName: "Mercedes C-Class",
          startDate: "2024-01-12",
          endDate: "2024-01-14",
          totalPrice: 450,
          status: "Confirmed"
        }
      ];
      setRecentBookings(mockBookings);

    } catch (error) {
      console.error("Failed to load dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats from cars data
  const stats = {
    totalCars: cars.length,
    availableCars: cars.filter(c => c.status === "Available").length,
    rentedCars: cars.filter(c => c.status === "Rented").length,
    maintenanceCars: cars.filter(c => c.status === "Maintenance").length,
    totalUsers: 42,
    activeBookings: 8,
    revenue: 12500,
    occupancyRate: cars.length > 0 ?
      Math.round((cars.filter(c => c.status === "Rented").length / cars.length) * 100) : 0
  };

  const quickActions = [
    {
      title: "Manage Cars",
      description: "Add, edit, or remove vehicles",
      icon: "car",
      color: "#8B5CF6",
      onClick: () => navigate("/admin/cars")
    },
    {
      title: "Bookings",
      description: "View and manage reservations",
      icon: "calendar",
      color: "#10B981",
      onClick: () => navigate("/admin/bookings")
    },
    {
      title: "Customers",
      description: "Manage user accounts",
      icon: "users",
      color: "#3B82F6",
      onClick: () => navigate("/admin/users")
    },
    {
      title: "Reports",
      description: "Analytics & insights",
      icon: "chart",
      color: "#F59E0B",
      onClick: () => navigate("/admin/reports")
    },
    {
      title: "Settings",
      description: "System configuration",
      icon: "settings",
      color: "#EF4444",
      onClick: () => navigate("/admin/settings")
    },
    {
      title: "Notifications",
      description: "View alerts & messages",
      icon: "bell",
      color: "#EC4899",
      onClick: () => navigate("/admin/notifications")
    }
  ];

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'car':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-6-7-6-7 6-7 6-2.7.6-3.5 1.1C.7 11.3 0 12.1 0 13v3c0 .6.4 1 1 1h2"></path>
            <circle cx="7" cy="17" r="2"></circle>
            <circle cx="17" cy="17" r="2"></circle>
          </svg>
        );
      case 'calendar':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        );
      case 'users':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        );
      case 'chart':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
        );
      case 'settings':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        );
      case 'bell':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="admin-dashboard loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard dark">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <div className="time-selector">
            {['today', 'week', 'month', 'year'].map(range => (
              <button
                key={range}
                className={`time-btn ${timeRange === range ? 'active' : ''}`}
                onClick={() => setTimeRange(range)}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Stats */}
      <div className="main-stats-grid">
        <div className="main-stat-card">
          <div className="main-stat-content">
            <div className="main-stat-icon revenue">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <div className="main-stat-details">
              <p className="main-stat-label">Total Revenue</p>
              <p className="main-stat-value">{formatCurrency(stats.revenue)}</p>
            </div>
          </div>
          <div className="stat-trend positive">↑ 12% from last month</div>
        </div>

        <div className="main-stat-card">
          <div className="main-stat-content">
            <div className="main-stat-icon cars">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-6-7-6-7 6-7 6-2.7.6-3.5 1.1C.7 11.3 0 12.1 0 13v3c0 .6.4 1 1 1h2"></path>
                <circle cx="7" cy="17" r="2"></circle>
                <circle cx="17" cy="17" r="2"></circle>
              </svg>
            </div>
            <div className="main-stat-details">
              <p className="main-stat-label">Total Cars</p>
              <p className="main-stat-value">{stats.totalCars}</p>
            </div>
          </div>
          <div className="stat-trend positive">↑ {stats.availableCars} available</div>
        </div>

        <div className="main-stat-card">
          <div className="main-stat-content">
            <div className="main-stat-icon bookings">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <div className="main-stat-details">
              <p className="main-stat-label">Active Bookings</p>
              <p className="main-stat-value">{stats.activeBookings}</p>
            </div>
          </div>
          <div className="stat-trend positive">↑ {Math.round(stats.occupancyRate)}% occupancy</div>
        </div>
      </div>

      {/* Quick Actions & Detailed Stats */}
      <div className="dashboard-content">
        {/* Left Column */}
        <div className="content-left">
          <section className="section-card">
            <div className="section-header">
              <h3 className="section-title">Quick Actions</h3>
              <button className="section-action" onClick={() => navigate("/admin/cars")}>
                View All →
              </button>
            </div>
            <div className="quick-actions-grid">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  className="quick-action-card"
                  onClick={action.onClick}
                  style={{ borderColor: action.color }}
                >
                  <div className="action-icon" style={{ color: action.color }}>
                    {getIcon(action.icon)}
                  </div>
                  <div className="action-content">
                    <h4>{action.title}</h4>
                    <p>{action.description}</p>
                  </div>
                  <div className="action-arrow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="section-card">
            <div className="section-header">
              <h3 className="section-title">Car Fleet Status</h3>
            </div>
            <div className="fleet-stats">
              <div className="fleet-stat">
                <div className="fleet-stat-label">
                  <span className="status-dot available"></span>
                  Available
                </div>
                <div className="fleet-stat-value">{stats.availableCars}</div>
                <div className="fleet-stat-bar">
                  <div
                    className="fleet-stat-progress available"
                    style={{ width: `${(stats.availableCars / stats.totalCars) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="fleet-stat">
                <div className="fleet-stat-label">
                  <span className="status-dot rented"></span>
                  Rented
                </div>
                <div className="fleet-stat-value">{stats.rentedCars}</div>
                <div className="fleet-stat-bar">
                  <div
                    className="fleet-stat-progress rented"
                    style={{ width: `${(stats.rentedCars / stats.totalCars) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="fleet-stat">
                <div className="fleet-stat-label">
                  <span className="status-dot maintenance"></span>
                  Maintenance
                </div>
                <div className="fleet-stat-value">{stats.maintenanceCars}</div>
                <div className="fleet-stat-bar">
                  <div
                    className="fleet-stat-progress maintenance"
                    style={{ width: `${(stats.maintenanceCars / stats.totalCars) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </section>

          {/* Location Manager Component */}
          <LocationManager />

        </div>

        {/* Right Column */}
        <div className="content-right">
          <section className="section-card">
            <div className="section-header">
              <h3 className="section-title">Recent Bookings</h3>
              <button className="section-action" onClick={() => navigate("/admin/bookings")}>
                View All →
              </button>
            </div>
            <div className="bookings-list">
              {recentBookings.length > 0 ? (
                recentBookings.map(booking => (
                  <div key={booking.id} className="booking-item">
                    <div className="booking-info">
                      <div className="booking-header">
                        <h4 className="booking-title">{booking.carName}</h4>
                        <span className={`booking-status ${booking.status.toLowerCase()}`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="booking-user">{booking.userName}</p>
                      <div className="booking-dates">
                        <span>{new Date(booking.startDate).toLocaleDateString()}</span>
                        <span>→</span>
                        <span>{new Date(booking.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="booking-price">
                      {formatCurrency(booking.totalPrice)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-bookings">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <p>No recent bookings</p>
                </div>
              )}
            </div>
          </section>

          <section className="section-card">
            <div className="section-header">
              <h3 className="section-title">System Overview</h3>
            </div>
            <div className="system-stats">
              <div className="system-stat">
                <div className="system-stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="system-stat-details">
                  <p className="system-stat-label">Total Users</p>
                  <p className="system-stat-value">{stats.totalUsers}</p>
                </div>
              </div>
              <div className="system-stat">
                <div className="system-stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>
                <div className="system-stat-details">
                  <p className="system-stat-label">Occupancy Rate</p>
                  <p className="system-stat-value">{Math.round(stats.occupancyRate)}%</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;