import React from "react";
import "../Booking.css";

// Roadmap data
const ROADMAPS = [
  {
    id: "frontend",
    title: "Frontend Engineer",
    subtitle: "UI, UX, frameworks & performance",
    steps: [
      "HTML & CSS (semantic, accessibility)",
      "JavaScript (ES6+)",
      "Responsive design & CSS architecture",
      "React (components, hooks, state)",
      "State management (Redux / Zustand)",
      "Testing (Jest, React Testing Library)",
      "Performance & build tooling (Vite, Webpack)"
    ],
  },
  {
    id: "backend",
    title: "Backend Engineer",
    subtitle: "APIs, databases & systems",
    steps: [
      "Server fundamentals (HTTP, REST)",
      "Node.js / Express or Python / Django",
      "Relational DB (Postgres) & NoSQL (MongoDB)",
      "Authentication & Authorization (JWT, OAuth)",
      "Caching, Queues (Redis, RabbitMQ)",
      "Testing & API design",
      "Deployment & monitoring"
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Engineer",
    subtitle: "Frontend + Backend + DevOps basics",
    steps: [
      "Master one frontend framework (React)",
      "Build REST/GraphQL APIs",
      "Databases & ORMs",
      "CI/CD basics & containerization (Docker)",
      "End-to-end testing & observability",
      "Project architecture & design patterns",
      "Deploy full apps to cloud"
    ],
  },
  {
    id: "devops",
    title: "DevOps Engineer",
    subtitle: "Infra, automation & reliability",
    steps: [
      "Linux & networking basics",
      "CI/CD pipelines (GitHub Actions, Jenkins)",
      "Containers & orchestration (Docker, Kubernetes)",
      "Infrastructure as Code (Terraform)",
      "Monitoring & logging (Prometheus, Grafana)",
      "Security best practices"
    ],
  },
  {
    id: "data_science",
    title: "Data Science",
    subtitle: "Modeling, statistics & ML",
    steps: [
      "Python & libraries (pandas, numpy)",
      "Statistics & probability fundamentals",
      "Data cleaning & EDA",
      "Machine learning (scikit-learn, XGBoost)",
      "Deep learning basics",
      "Model evaluation & deployment"
    ],
  },
];

const Booking = () => {
  return (
    <div className="booking-container">
      <h2 className="booking-title">Career Roadmaps & Mentorship</h2>

      {/* Roadmap Cards */}
      <div className="roadmap-grid">
        {ROADMAPS.map((rm) => (
          <div key={rm.id} className="roadmap-card">
            <div className="card-header">
              <h3 className="card-title">{rm.title}</h3>
              <p className="card-sub">{rm.subtitle}</p>
            </div>
            <ul className="card-steps">
              {rm.steps.slice(0, 4).map((s, i) => (
                <li key={i} className="step">{s}</li>
              ))}
            </ul>

            <details className="more">
              <summary>See full roadmap</summary>
              <ol className="full-steps">
                {rm.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </details>

            <div className="card-actions">
              <button className="btn-book">Book Session</button>
              <button className="btn-outline">View Resources</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Booking;
