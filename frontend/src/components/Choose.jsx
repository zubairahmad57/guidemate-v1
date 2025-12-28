import React from "react";
import "../Choose.css";

const Choose = () => {
  const reasons = [
    {
      id: 1,
      title: "Expert Mentors",
      description:
        "Learn directly from industry experts with years of real-world experience.",
      icon: "🎓",
    },
    {
      id: 2,
      title: "Flexible Scheduling",
      description:
        "Book sessions at times that suit your routine and convenience.",
      icon: "⏰",
    },
    {
      id: 3,
      title: "Affordable Pricing",
      description:
        "Get high-quality mentorship and training without heavy costs.",
      icon: "💰",
    },
    {
      id: 4,
      title: "Personalized Guidance",
      description:
        "Every session is tailored to your specific goals and career path.",
      icon: "🤝",
    },
  ];

  return (
    <div className="choose-container">
      <div className="choose-content-wrapper">
        <h2 className="choose-title">Why Choose Us?</h2>
        <p className="choose-subtitle">
          We provide a unique learning and mentorship experience designed to help
          you succeed.
        </p>
        <div className="reasons-list">
          {reasons.map((reason) => (
            <div key={reason.id} className="reason-card">
              <div className="reason-icon">{reason.icon}</div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-desc">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Choose;