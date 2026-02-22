import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    age: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await register(formData);
      localStorage.setItem("token", data.token);
      alert("User registered successfully");
      
      // Redirect to login page after successful registration
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create Account</h2>
        <p className="register-subtitle">Join AutoCare Rental</p>
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="register-form-group">
            <input 
              name="username" 
              placeholder="Full Name" 
              onChange={handleChange}
              className="register-input"
              required
            />
          </div>
          
          <div className="register-form-group">
            <input 
              name="phone" 
              placeholder="Phone Number" 
              onChange={handleChange}
              className="register-input"
              required
            />
          </div>
          
          <div className="register-form-group">
            <input 
              name="age" 
              type="number" 
              placeholder="Age" 
              onChange={handleChange}
              className="register-input"
              min="18"
              required
            />
          </div>
          
          <div className="register-form-group">
            <input 
              name="email" 
              type="email" 
              placeholder="Email" 
              onChange={handleChange}
              className="register-input"
              required
            />
          </div>
          
          <div className="register-form-group">
            <input 
              name="password" 
              type="password" 
              placeholder="Password" 
              onChange={handleChange}
              className="register-input"
              required
            />
          </div>
          
          <button type="submit" className="register-submit-btn">
            Register
          </button>
          
          <p className="register-link">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;