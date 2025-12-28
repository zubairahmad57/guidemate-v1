import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MyNavbar from "./components/navbar";
import HomeLogin from "./components/home-login";
import Booking from "./components/booking";
import Choose from "./components/Choose";
import Announcement from "./components/announcement";
import Testimonial from "./components/Testinomial";
import Footer from "./components/Footer";
import ForgotPassword from "./components/ForgotPassword";

// New pages
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<HomeLogin />} />
        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />
        <Route path="/choose" element={<Choose />} />
        <Route path="/announcement" element={<Announcement />} />
        <Route path="/testimonial" element={<Testimonial />} />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
          
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;

