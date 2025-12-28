import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Better than window.location
import api from "../api";
import "../Login.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(""); // Better error handling
  
  const navigate = useNavigate(); // React Router navigation

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      console.log("🚀 Starting login with:", { email: form.email });
      
      const res = await api.post("/api/auth/login", form);
      
      console.log("✅ Login response:", res.data);
      
      if (res.data.success) {
        // Store token and user data
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        
        // Set API default header for future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        
        // Redirect based on role using React Router
        if (res.data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(res.data.msg || "Login failed");
      }
      
    } catch (err) {
      console.error("❌ Login error:", err);
      
      let errorMessage = "Login failed. Please try again.";
      
      if (err.response?.status === 423) {
        errorMessage = "Account temporarily locked. Please try again later.";
      } else if (err.response?.status === 429) {
        errorMessage = "Too many login attempts. Please try again later.";
      } else if (err.response?.data?.msg) {
        errorMessage = err.response.data.msg;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login to Your Account</h2>
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="error-message" style={{
            color: '#e74c3c',
            backgroundColor: '#fdf2f2',
            padding: '10px',
            borderRadius: '4px',
            marginBottom: '15px',
            border: '1px solid #f5c6cb'
          }}>
            {error}
          </div>
        )}
        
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
            placeholder="Password" 
            value={form.password}
            onChange={handleChange} 
            required 
            disabled={loading}
            autoComplete="current-password"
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
        
        <div className="form-options">
          <a href="/forgot-password" className="forgot-password">
            Forgot Password?
          </a>
        </div>
        
        <button type="submit" disabled={loading} className="login-btn">
          {loading ? "Signing In..." : "Sign In"}
        </button>
        
        <div className="signup-link">
          Don't have an account? <a href="/signup">Sign Up</a>
        </div>
      </form>
    </div>
  );
};

export default Login;