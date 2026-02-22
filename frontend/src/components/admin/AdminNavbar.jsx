// AdminNavbar.js
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import './AdminNavbar.css';

function AdminNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleDropdown = () => setShowDropdown(!showDropdown);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Get admin user info
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-container">
        {/* Admin Brand */}
        <div className="admin-brand-section">
          <Link to="/admin/dashboard" className="admin-brand" onClick={closeMenu}>
            <span className="admin-brand-text">AutoCare Admin</span>
          </Link>
          
        </div>

        {/* Mobile Menu Toggle */}
        <button className="admin-toggle" onClick={toggleMenu}>
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Admin Navigation Links */}
        <ul className={`admin-nav ${isMenuOpen ? "active" : ""}`}>
          <li>
            <Link 
              to="/admin/dashboard" 
              className={`admin-link ${location.pathname === "/admin/dashboard" ? "active" : ""}`}
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/admin/cars" 
              className={`admin-link ${location.pathname === "/admin/cars" ? "active" : ""}`}
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-6-7-6-7 6-7 6-2.7.6-3.5 1.1C.7 11.3 0 12.1 0 13v3c0 .6.4 1 1 1h2"></path>
                <circle cx="7" cy="17" r="2"></circle>
                <circle cx="17" cy="17" r="2"></circle>
                <path d="M8 17V5c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v12"></path>
              </svg>
              Manage Cars
            </Link>
          </li>
          <li>
            <Link 
              to="/admin/bookings" 
              className={`admin-link ${location.pathname === "/admin/bookings" ? "active" : ""}`}
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              Bookings
            </Link>
          </li>
          <li>
            <Link 
              to="/admin/users" 
              className={`admin-link ${location.pathname === "/admin/users" ? "active" : ""}`}
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Users
            </Link>
          </li>
          <li>
            <Link 
              to="/admin/analytics" 
              className={`admin-link ${location.pathname === "/admin/analytics" ? "active" : ""}`}
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3v18h18"></path>
                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
              </svg>
              Analytics
            </Link>
          </li>
        </ul>

        {/* Admin Profile Section */}
        <div className={`admin-auth ${isMenuOpen ? "active" : ""}`}>
          <div className="admin-profile-container">
            <button className="admin-profile-button" onClick={toggleDropdown}>
              <div className="admin-profile-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : "A"}
              </div>
              <div className="admin-profile-info">
                <span className="admin-profile-name">{user?.name || "Admin"}</span>
                <span className="admin-profile-role">Administrator</span>
              </div>
              <svg 
                className={`admin-dropdown-arrow ${showDropdown ? "rotate" : ""}`}
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            {showDropdown && (
              <div className="admin-profile-dropdown">
                <div className="admin-dropdown-header">
                  <div className="admin-dropdown-avatar">
                    {user?.name ? user.name.charAt(0).toUpperCase() : "A"}
                  </div>
                  <div className="admin-dropdown-user-info">
                    <div className="admin-dropdown-username">{user?.name || "Admin"}</div>
                    <div className="admin-dropdown-email">{user?.email || "admin@autocare.com"}</div>
                    <div className="admin-dropdown-role">Administrator</div>
                  </div>
                </div>
                <div className="admin-dropdown-divider"></div>
                <Link to="/admin/profile" className="admin-dropdown-item" onClick={() => { setShowDropdown(false); closeMenu(); }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  Admin Profile
                </Link>
                <Link to="/admin/settings" className="admin-dropdown-item" onClick={() => { setShowDropdown(false); closeMenu(); }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                  </svg>
                  Settings
                </Link>
                <Link to="/" className="admin-dropdown-item" onClick={() => { setShowDropdown(false); closeMenu(); }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>
                  </svg>
                  View Site
                </Link>
                <div className="admin-dropdown-divider"></div>
                <button className="admin-dropdown-item logout-item" onClick={handleLogout}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar;