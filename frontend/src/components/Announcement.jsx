import React, { useState } from "react";
import "../Announcement.css";

const Announcement = () => {
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState([]);

  const handlePost = () => {
    if (!link && !message) {
      alert("Please add a link or message before posting.");
      return;
    }

    const newAnnouncement = {
      id: Date.now(),
      link,
      message,
      date: new Date().toLocaleString(),
    };

    setAnnouncements([newAnnouncement, ...announcements]);
    setLink("");
    setMessage("");
  };

  return (
    <div className="announcement-container">
      <h2 className="announcement-title">Make an Announcement</h2>

      <div className="announcement-form">
        <input
          type="text"
          placeholder="Paste Google Meet Link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="announcement-input"
        />
        <textarea
          placeholder="Write your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="announcement-textarea"
        />
        <button onClick={handlePost} className="announcement-btn">
          Post Announcement
        </button>
      </div>

      <div className="announcement-list">
        <h3>Recent Announcements</h3>
        {announcements.length === 0 ? (
          <p className="no-announcement">No announcements yet.</p>
        ) : (
          announcements.map((item) => (
            <div key={item.id} className="announcement-card">
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="announcement-link"
                >
                  Join Meeting
                </a>
              )}
              {item.message && (
                <p className="announcement-message">{item.message}</p>
              )}
              <span className="announcement-date">{item.date}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Announcement;

