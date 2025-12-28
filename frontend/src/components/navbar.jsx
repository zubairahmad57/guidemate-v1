import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Navbar.css";

const MyNavbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="my-navbar">
      {/* Brand / Logo */}
      <div className="brand">
        <Link to="/">
          <img
            src="/src/assets/icon.png"
            alt="MentorGuide Logo"
            className="brand-logo"
          />
        </Link>
      </div>

      {/* Toggle Button */}
      <input type="checkbox" id="nav-toggle" className="nav-toggle" />
      <label htmlFor="nav-toggle" className="nav-toggle-label">
        <span className="material-symbols-outlined">page_menu_ios</span>
      </label>

      {/* Links */}
      <ul className="nav-links">
        <li><Link to="/booking">Book Session</Link></li>
        <li><Link to="/choose">Mentors</Link></li>
        <li><Link to="/announcement">Announcements</Link></li>
      </ul>

      {/* Auth Buttons */}
      <div className="auth-actions">
        {token ? (
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        ) : (
          <>
            <Link to="/login" className="btn btn-login">Login</Link>
            <Link to="/signup" className="btn btn-signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default MyNavbar;

