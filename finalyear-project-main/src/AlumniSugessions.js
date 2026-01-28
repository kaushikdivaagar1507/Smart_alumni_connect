import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AlumniSugession.css";

function AlumniSuggestions() {
  const [student, setStudent] = useState(null);
  const [alumniSuggestions, setAlumniSuggestions] = useState([]);
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser || !storedUser._id) return;

    setStudent(storedUser);

    // Fetch alumni suggestions
    axios
      .get(`http://localhost:5000/api/alumni/suggestions/${storedUser._id}`)
      .then((res) => {
        console.log("Alumni suggestions received:", res.data);
        setAlumniSuggestions(res.data);
      })
      .catch((err) =>
        console.error("Error fetching suggestions:", err.message)
      );
  }, []);

  return (
    <div className="alumni-suggestions-page">
      <h2>Suggested Alumni for You</h2>

      {alumniSuggestions.length === 0 ? (
        <p>No suggestions available</p>
      ) : (
        <div className="alumni-grid">
          {alumniSuggestions.map((alumni) => (
            <div key={alumni._id} className="alumni-card">
              {alumni.imageUrl && (
                <img
                  src={`http://localhost:5000${alumni.imageUrl}`}
                  alt={alumni.firstName}
                  className="alumni-image"
                />
              )}
              <h3>
                {alumni.firstName} {alumni.lastName}
              </h3>
              <p>
                <strong>Skills:</strong> {alumni.skills}
              </p>
              <button onClick={() => setSelectedAlumni(alumni)}>
                View Profile
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal for selected alumni */}
      {selectedAlumni && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedAlumni(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedAlumni(null)}
            >
              &times;
            </button>

            {selectedAlumni.imageUrl && (
              <img
                src={`http://localhost:5000${selectedAlumni.imageUrl}`}
                alt={selectedAlumni.firstName}
                className="modal-image"
              />
            )}

            <h2>
              {selectedAlumni.firstName} {selectedAlumni.lastName}
            </h2>

            <p>
              <strong>Email:</strong> {selectedAlumni.email}
            </p>

            {/* 🔗 CONNECT BUTTON */}
            <a
              href={`mailto:${selectedAlumni.email}?subject=Connection from ${
                student?.firstName || "Student"
              }&body=Hi ${
                selectedAlumni.firstName
              }, I found your profile on the alumni portal and would like to connect with you.`}
              className="connect-btn"
            >
              Connect
            </a>

            <p>
              <strong>Phone:</strong> {selectedAlumni.phone || "N/A"}
            </p>
            <p>
              <strong>Skills:</strong> {selectedAlumni.skills}
            </p>
            <p>
              <strong>Area of Interest:</strong>{" "}
              {selectedAlumni.areaOfInterest}
            </p>
            <p>
              <strong>Batch:</strong> {selectedAlumni.batch}
            </p>
            <p>
              <strong>About:</strong> {selectedAlumni.about || "N/A"}
            </p>

            {selectedAlumni.interviewUrl && (
              <p>
                <strong>Interview Experience:</strong>{" "}
                <a
                  href={`http://localhost:5000${selectedAlumni.interviewUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View File
                </a>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AlumniSuggestions;
