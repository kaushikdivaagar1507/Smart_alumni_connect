import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminEvents.css";

function AdminEvents() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔐 Protect admin route
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "admin") {
      alert("Unauthorized access");
      navigate("/login");
      return;
    }

    fetchEvents();
  }, [navigate]);

  // 📥 Fetch all events
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/events");
      setEvents(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to load events:", err);
      alert("Failed to load events");
      setLoading(false);
    }
  };

  // 🗑 Delete event
  const deleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`);
      alert("Event deleted successfully ");

      // refresh list
      setEvents((prev) => prev.filter((event) => event._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete event ");
    }
  };

  if (loading) {
    return <div className="admin-events-page"><p>Loading events...</p></div>;
  }

  return (
    <div className="admin-events-page">
      <h1 className="admin-events-title">All Alumni Events</h1>

      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        <div className="admin-events-grid">
          {events.map((event) => (
            <div key={event._id} className="admin-event-card">
              
              {/* Image */}
              {event.imageUrl && (
                <img
                  src={`http://localhost:5000${event.imageUrl}`}
                  alt={event.title}
                  className="admin-event-image"
                />
              )}

              <div className="admin-event-content">
                <h3>{event.title}</h3>

                <p className="admin-event-date">
                  📅 {event.date}
                </p>

                <p className="admin-event-desc">
                  {event.description}
                </p>

                <p className="admin-event-posted">
                  👤 Posted by:{" "}
                  {event.postedBy?.firstName} {event.postedBy?.lastName}
                </p>

                <button
                  className="delete-btn"
                  onClick={() => deleteEvent(event._id)}
                >
                  🗑 Delete Event
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminEvents;
