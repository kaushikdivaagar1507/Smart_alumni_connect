import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentProfile.css";

function StudentProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [resumeStatus, setResumeStatus] = useState("not_uploaded");

  // Load user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser?._id) {
      alert("Please login first");
      navigate("/login");
      return;
    }
    setUser(storedUser);
    setResumeStatus(storedUser.resumeStatus || "not_uploaded");
  }, [navigate]);

  // Upload / Re-upload resume
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/upload-resume/${user._id}`,
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      if (res.ok) {
        setUser(data.student);
        setResumeStatus(data.student.resumeStatus);
        localStorage.setItem("user", JSON.stringify(data.student));

        alert("Resume uploaded successfully. Status: Pending Approval");
      } else {
        alert(data.message || "Resume upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during resume upload");
    }
  };

  if (!user) return <p>Loading profile...</p>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>Student Profile</h2>

        <p><strong>First Name:</strong> {user.firstName || "-"}</p>
        <p><strong>Last Name:</strong> {user.lastName || "-"}</p>
        <p><strong>Email:</strong> {user.email || "-"}</p>
        <p><strong>Skills:</strong> {user.skills || "-"}</p>
        <p><strong>Area of Interest:</strong> {user.areaOfInterest || "-"}</p>
        <p><strong>Batch:</strong> {user.batch || "-"}</p>

        {/* Resume Section */}
        <div className="resume-section">
          <strong>Resume:</strong>

          {/* NOT UPLOADED */}
          {resumeStatus === "not_uploaded" && (
            <>
             <label className="custom-file-upload">
   
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                  />
                </label>

              <span className="status not-uploaded">Not Uploaded</span>
            </>
          )}

          {/* PENDING */}
          {resumeStatus === "pending" && (
            <>
              <span className="status pending">Pending Approval</span>
              {user.resumeUrl && (
                <a
                  href={`http://localhost:5000/${user.resumeUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Uploaded Resume
                </a>
              )}
            </>
          )}

          {/* APPROVED */}
          {resumeStatus === "approved" && (
            <>
              <span className="status approved">Approved </span>
              {user.resumeUrl && (
                <a
                  href={`http://localhost:5000/${user.resumeUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              )}
            </>
          )}

          {/* REJECTED */}
          {resumeStatus === "rejected" && (
            <>
              <span className="status rejected">
                 Resume Rejected
              </span>

              {user.resumeRejectedReason && (
                <p className="reject-reason">
                  <strong>Reason:</strong> {user.resumeRejectedReason}
                </p>
              )}

              <p>Please upload a corrected resume.</p>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
              />
            </>
          )}
        </div>

        <button onClick={() => navigate("/student/home")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
