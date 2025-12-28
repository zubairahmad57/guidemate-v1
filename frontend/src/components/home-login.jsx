import React from "react";
import "../HomeLogin.css";

const HomeLogin = () => {
  return (
    <div className="home-login">
      {/* Hero Section with background image */}
      <section
        className="hero-section"
        style={{
          backgroundImage: "url('/image2.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="hero-content">
          <h1>
            Welcome to <span className="highlight">MentorGuide</span>
          </h1>
          <p>
            Book 1:1 sessions with top mentors, schedule meetings, and grow your
            skills with expert guidance.
          </p>
          <button className="hero-btn">Book Your First Session</button>
        </div>
        <div className="hero-image">
          {/* ✅ still showing extra hero image */}
          <img src="/image1.jpeg" alt="Hero Illustration" />
        </div>
      </section>
    </div>
  );
};

export default HomeLogin;


