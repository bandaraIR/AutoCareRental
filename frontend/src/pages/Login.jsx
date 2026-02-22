import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import BlockedUserModal from "../components/BlockedUserModal";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [blockedModalOpen, setBlockedModalOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await login(formData);

      // Store token in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // CHECK USER ROLE AND REDIRECT ACCORDINGLY
      if (data.user.role === "admin") {
        navigate("/admin/dashboard"); // Redirect admin to admin dashboard
      } else {
        navigate("/cars"); // Redirect regular users to cars page
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Login failed";

      // Check if user is blocked (Status 403 from backend)
      if (err.response?.status === 403 && errorMsg.toLowerCase().includes("blocked")) {
        setBlockedModalOpen(true);
      } else {
        setError(errorMsg || "Login failed. Please try again.");
      }
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to bottom, #e0f2fe, #ffffff)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      padding: '40px',
      width: '100%',
      maxWidth: '400px'
    },
    title: {
      fontSize: '28px',
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: '8px',
      textAlign: 'center'
    },
    subtitle: {
      fontSize: '14px',
      color: '#64748b',
      marginBottom: '30px',
      textAlign: 'center'
    },
    form: {
      width: '100%'
    },
    errorMessage: {
      backgroundColor: '#fee2e2',
      border: '1px solid #fecaca',
      color: '#dc2626',
      padding: '12px',
      borderRadius: '8px',
      fontSize: '14px',
      marginBottom: '20px',
      textAlign: 'center'
    },
    input: {
      width: '100%',
      padding: '14px',
      fontSize: '15px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      marginBottom: '20px',
      backgroundColor: '#ffffff',
      color: '#334155',
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'border-color 0.2s, box-shadow 0.2s'
    },
    inputFocus: {
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    button: {
      width: '100%',
      padding: '14px',
      fontSize: '16px',
      fontWeight: '500',
      color: 'white',
      backgroundColor: '#3b82f6',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      marginTop: '10px',
      transition: 'background-color 0.2s',
      opacity: loading ? 0.7 : 1
    },
    buttonHover: {
      backgroundColor: '#2563eb'
    },
    forgotLink: {
      display: 'block',
      textAlign: 'right',
      fontSize: '13px',
      color: '#64748b',
      marginTop: '-10px',
      marginBottom: '20px',
      textDecoration: 'none',
      transition: 'color 0.2s'
    },
    forgotLinkHover: {
      color: '#3b82f6'
    },
    signupLink: {
      textAlign: 'center',
      fontSize: '14px',
      color: '#64748b',
      marginTop: '20px'
    },
    signupAnchor: {
      color: '#3b82f6',
      textDecoration: 'none',
      fontWeight: '500',
      transition: 'text-decoration 0.2s'
    },
    signupAnchorHover: {
      textDecoration: 'underline'
    }
  };

  // State for hover effects
  const [hoverStates, setHoverStates] = useState({
    button: false,
    forgotLink: false,
    signupAnchor: false,
    emailInput: false,
    passwordInput: false
  });

  const handleMouseEnter = (element) => {
    setHoverStates(prev => ({ ...prev, [element]: true }));
  };

  const handleMouseLeave = (element) => {
    setHoverStates(prev => ({ ...prev, [element]: false }));
  };

  return (
    <div style={styles.container}>
      <BlockedUserModal
        isOpen={blockedModalOpen}
        onClose={() => setBlockedModalOpen(false)}
      />

      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Sign in to your account</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {error && (
            <div style={styles.errorMessage}>
              {error}
            </div>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            style={{
              ...styles.input,
              ...(hoverStates.emailInput && styles.inputFocus)
            }}
            onFocus={() => handleMouseEnter('emailInput')}
            onBlur={() => handleMouseLeave('emailInput')}
            required
            disabled={loading}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={{
              ...styles.input,
              ...(hoverStates.passwordInput && styles.inputFocus)
            }}
            onFocus={() => handleMouseEnter('passwordInput')}
            onBlur={() => handleMouseLeave('passwordInput')}
            required
            disabled={loading}
          />

          <a
            href="/forgot-password"
            style={{
              ...styles.forgotLink,
              ...(hoverStates.forgotLink && styles.forgotLinkHover)
            }}
            onMouseEnter={() => handleMouseEnter('forgotLink')}
            onMouseLeave={() => handleMouseLeave('forgotLink')}
          >
            Forgot password?
          </a>

          <button
            type="submit"
            style={{
              ...styles.button,
              ...(hoverStates.button && !loading && styles.buttonHover)
            }}
            onMouseEnter={() => handleMouseEnter('button')}
            onMouseLeave={() => handleMouseLeave('button')}
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <p style={styles.signupLink}>
            Don't have an account?{' '}
            <a
              href="/register"
              style={{
                ...styles.signupAnchor,
                ...(hoverStates.signupAnchor && styles.signupAnchorHover)
              }}
              onMouseEnter={() => handleMouseEnter('signupAnchor')}
              onMouseLeave={() => handleMouseLeave('signupAnchor')}
            >
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;