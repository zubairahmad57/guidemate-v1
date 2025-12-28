import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Better navigation
import api from "../api";
import "../Login.css"; // Reuse Login.css since it has .signup-container styles

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      console.log("🚀 Starting signup with:", { name: form.name, email: form.email });
      
      const res = await api.post("/api/auth/signup", form);
      
      console.log("✅ Signup response:", res.data);
      
      if (res.data.success) {
        // Success - redirect to login
        alert(res.data.msg || "Account created successfully! Please login.");
        navigate("/login");
      } else {
        setError(res.data.msg || "Signup failed");
      }
      
    } catch (err) {
      console.error("❌ Signup error:", err);
      
      let errorMessage = "Signup failed. Please try again.";
      
      if (err.response?.data?.msg) {
        errorMessage = err.response.data.msg;
      } else if (err.response?.status === 400) {
        errorMessage = "Invalid input. Please check your information.";
      } else if (err.response?.status === 409) {
        errorMessage = "Email already exists. Please use a different email.";
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <div className="form-group">
          <input 
            name="name" 
            type="text"
            placeholder="Full Name" 
            value={form.name}
            onChange={handleChange} 
            required 
            disabled={loading}
            autoComplete="name"
            minLength="2"
            maxLength="50"
          />
        </div>
        
        <div className="form-group">
          <input 
            name="email" 
            type="email" 
            placeholder="Email Address" 
            value={form.email}
            onChange={handleChange} 
            required 
            disabled={loading}
            autoComplete="email"
          />
        </div>
        
        <div className="form-group password-group">
          <input 
            name="password" 
            type={showPassword ? "text" : "password"}
            placeholder="Password (min 6 characters)" 
            value={form.password}
            onChange={handleChange} 
            required 
            disabled={loading}
            autoComplete="new-password"
            minLength="6"
          />
          <button 
            type="button" 
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            disabled={loading}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
        
        <button type="submit" disabled={loading} className="login-btn">
          {loading ? "Creating Account..." : "Create Account"}
        </button>
        
        <div className="signup-link">
          Already have an account? <a href="/login">Sign In</a>
        </div>
      </form>
    </div>
  );
};

export default Signup;
