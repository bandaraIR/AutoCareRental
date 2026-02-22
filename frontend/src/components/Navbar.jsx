import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  // Check authentication status on mount and route change
  useEffect(() => {
    checkAuthStatus();
  }, [location]);

  const checkAuthStatus = () => {
    const token = localStorage.getItem("token");
    let userObj = null;

    try {
      const userData = localStorage.getItem("user");
      if (userData && userData !== "undefined") {
        userObj = JSON.parse(userData);
      }
    } catch (err) {
      console.error("Failed to parse user data from localStorage:", err);
    }

    if (token) {
      setIsAuthenticated(true);
      setUser(userObj);
    } else {
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleDropdown = () => setShowDropdown(!showDropdown);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setUser(null);
    setShowDropdown(false);
    closeMenu();
    navigate("/");
  };

  // Check if logged in user is admin
  const isAdmin = user?.email === "admin@example.com";

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand / Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-brand-text">AutoCare Rental</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button className="navbar-toggle" onClick={toggleMenu}>
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Links */}
        <ul className={`navbar-nav ${isMenuOpen ? "active" : ""}`}>
          <li>
            <Link 
              to="/" 
              className={`navbar-link ${location.pathname === "/" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              className={`navbar-link ${location.pathname === "/about" ? "active" : ""}`}
              onClick={closeMenu}
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              to="/cars" 
              className={`navbar-link ${location.pathname === "/cars" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Fleet
            </Link>
          </li>
          <li>
            <Link 
              to="/rentals" 
              className={`navbar-link ${location.pathname === "/rentals" ? "active" : ""}`}
              onClick={closeMenu}
            >
              Reservations
              <span className="navbar-badge">3</span>
            </Link>
          </li>
          {isAdmin && (
            <li>
              <Link 
                to="/admin" 
                className={`navbar-link ${location.pathname === "/admin" ? "active" : ""}`}
                onClick={closeMenu}
              >
                Admin Dashboard
              </Link>
            </li>
          )}
        </ul>

        {/* Auth / Profile */}
        <div className={`navbar-auth ${isMenuOpen ? "active" : ""}`}>
          {isAuthenticated ? (
            <div className="profile-container">
              <button className="profile-button" onClick={toggleDropdown}>
                <div className="profile-avatar">
                  {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
                </div>
                <span className="profile-name">{user?.username || "User"}</span>
                <svg 
                  className={`dropdown-arrow ${showDropdown ? "rotate" : ""}`}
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
                <div className="profile-dropdown">
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">
                      {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div className="dropdown-user-info">
                      <div className="dropdown-username">{user?.username || "User"}</div>
                      <div className="dropdown-email">{user?.email || "user@example.com"}</div>
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link to="/profile" className="dropdown-item" onClick={() => { setShowDropdown(false); closeMenu(); }}>
                    Profile
                  </Link>
                  <Link to="/rentals" className="dropdown-item" onClick={() => { setShowDropdown(false); closeMenu(); }}>
                    My Rentals
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout-item" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="auth-button login-button" onClick={closeMenu}>
                Sign In
              </Link>
              <Link to="/register" className="auth-button register-button" onClick={closeMenu}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;