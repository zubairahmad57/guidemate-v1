import React from "react";
import "../Testimonial.css";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      name: "Abdul Basid",
      role: "Frontend Developer at MohjayInfotech",
      feedback:
        "MateGuide helped me connect with industry experts. The mentorship sessions were extremely practical and boosted my confidence for interviews.",
     
    },
    {
      id: 2,
      name: "Ashwani Rajput",
      role: "Full-Stack Developer at MohjayInfotech",
      feedback:
        "I loved the flexible booking system. I was able to schedule sessions with mentors who guided me in my project work.",
     
    },
    {
      id: 3,
      name: "Charu Bhatt",
      role: "Intern At MohjayInfotech",
      feedback:
        "Affordable pricing with great mentors! I recommend MateGuide to anyone looking for career growth and personal guidance.",
      
    },
  ];

  return (
    <div className="testimonial-container">
      <h2 className="testimonial-title">What Our Students Say</h2>
      <p className="testimonial-subtitle">
        Real experiences from learners who trusted MateGuide for their growth.
      </p>
      <div className="testimonial-list">
        {testimonials.map((item) => (
          <div key={item.id} className="testimonial-card">
        
            <p className="testimonial-feedback">“{item.feedback}”</p>
            <h3 className="testimonial-name">{item.name}</h3>
            <span className="testimonial-role">{item.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
