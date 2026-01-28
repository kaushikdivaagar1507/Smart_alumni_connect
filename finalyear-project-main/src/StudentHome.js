import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentHome.css";

function StudentHome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
      fetchAlumniEvents();
    }
  }, [navigate]);

  const fetchAlumniEvents = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/events");
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error("Failed to fetch events", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  const firstLetter = user.firstName.charAt(0).toUpperCase();

  return (
    <div className="student-home">

      {/* --- Top Bar --- */}
      <div className="top-bar">
        <h2>Student Dashboard</h2>
        


        
        
        <div className="top-bar-right">
          {/* Alumni Suggestions Link */}
          <div 
            className="alumni-link" 
            onClick={() => navigate("/alumni-suggestions")}
          >
            Alumni Suggestions
          </div>
          <div className="digital-assistance" onClick={()=>navigate("/digital-assistance")}>Digital Assistace</div>


          {/* Profile Section */}
          <div className="profile-section">
            <div
              className="avatar"
              onClick={() => setShowProfile(!showProfile)}
            >
              {firstLetter}
            </div>

            {showProfile && (
              <div className="profile-dropdown">
                <p><strong>Name:</strong> {user.firstName}</p>
                <p><strong>Role:</strong> Student</p>

                <button onClick={() => navigate("/student-profile")}>
                  View Profile
                </button>

                <button className="logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- Alumni Events Section --- */}
      <div className="events-section">
        <h3>Alumni Posted Events</h3>

        {events.length === 0 ? (
          <p>No events available</p>
        ) : (
          <div className="events-grid">
            {events.map((event, index) => (
              <div key={index} className="event-card">
                {event.imageUrl && (
                  <img
                    src={`http://localhost:5000${event.imageUrl}`}
                    alt={event.title}
                    className="event-image"
                  />
                )}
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
                  <small>Posted by: {event.postedBy}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default StudentHome;
