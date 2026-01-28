import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AlumniHome.css";

function AlumniHome() {
  const navigate = useNavigate();
  const [alumni, setAlumni] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) navigate("/login");
    else setAlumni(storedUser);

    fetchEvents();
  }, [navigate]);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events");
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events", err);
    }
  };

  if (!alumni) return null;

  const firstLetter = alumni.firstName?.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="alumni-home">
      {/* ===== TOP BAR ===== */}
      <div className="top-bar">
        <h2>AlumniView</h2>

        <div className="profile-section">
          <div className="avatar" onClick={() => setShowProfile(!showProfile)}>
            {firstLetter}
          </div>

          {showProfile && (
            <div className="profile-dropdown">
              <p><strong>{alumni.firstName}</strong></p>
              <button onClick={() => navigate("/alumni-profile")}>
                View Profile
              </button>
              <button className="logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===== MAIN LAYOUT ===== */}
      <div className="main-layout">

        {/* ===== LEFT SIDE – POSTS FEED ===== */}
        <div className="feed-section">
          <h3 className="section-title">Alumni Posts</h3>

          {events.length === 0 ? (
            <p className="no-events">No events posted yet</p>
          ) : (
            <div className="events-grid">
              {events.map((event) => (
                <div key={event._id} className="event-card">
                  <div className="event-flex">
                    
                    {/* LEFT — TEXT */}
                    <div className="event-content">
                      <h4>{event.title}</h4>
                      <span className="date">
                        {event.date
                          ? new Date(event.date).toLocaleDateString("en-US", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "No date"}
                      </span>
                      <p>{event.description}</p>
                    </div>

                    {/* RIGHT — IMAGE */}
                    {event.imageUrl && (
                      <div className="event-image-wrapper">
                        <img
                          src={`http://localhost:5000${event.imageUrl}`}
                          alt={event.title}
                          className="event-image"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ===== RIGHT SIDE – SIDEBAR ===== */}
        <div className="sidebar">
          <div className="sidebar-card">
            <button
              className="sidebar-btn"
              onClick={() => navigate("/post-event")}
            >
              ➕ Add Events
            </button>

            <button
              className="sidebar-btn"
              onClick={() => navigate("/alumni-profile")}
            >
              ➕ Add Interview Experience
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlumniHome;
