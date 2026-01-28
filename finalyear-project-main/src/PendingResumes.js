import React, { useEffect, useState } from "react";
import "./PendingResumes.css";

function PendingResumes() {
  const [pendingStudents, setPendingStudents] = useState([]);

  // Logged-in admin
  const admin = JSON.parse(localStorage.getItem("user"));

  // Fetch pending resumes
  const fetchPendingResumes = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/pending-resumes"
      );
      const data = await res.json();

      if (res.ok) {
        setPendingStudents(data.students || []);
      } else {
        alert(data.message || "Failed to load pending resumes");
      }
    } catch (err) {
      console.error("Fetch pending resumes error:", err);
      alert("Server error while fetching resumes");
    }
  };

  useEffect(() => {
    fetchPendingResumes();
  }, []);

  // Approve resume
  const approveResume = async (studentId) => {
    if (!admin || admin.role !== "admin") {
      alert("Unauthorized access");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/admin/approve-resume/${studentId}`,
        {
          method: "PUT",
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("interview Exprience approved successfully");
        fetchPendingResumes();
      } else {
        alert(data.message || "Approval failed");
      }
    } catch (err) {
      console.error("Approve resume error:", err);
      alert("Server error during approval");
    }
  };

  // Reject resume
  const rejectResume = async (studentId) => {
    if (!admin || admin.role !== "admin") {
      alert("Unauthorized access");
      return;
    }

    const confirmReject = window.confirm(
      "Are you sure you want to reject this resume?"
    );
    if (!confirmReject) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/admin/reject-resume/${studentId}`,
        {
          method: "PUT",
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Resume rejected");
        fetchPendingResumes();
      } else {
        alert(data.message || "Rejection failed");
      }
    } catch (err) {
      console.error("Reject resume error:", err);
      alert("Server error during rejection");
    }
  };

  if (!pendingStudents.length) {
    return (
      <div className="pending-resumes-page">
        <h2>Pending interview Exprience</h2>
        <p>No pending interview Exprience.</p>
      </div>
    );
  }

  return (
    <div className="pending-resumes-page">
      <h2>Pending Resumes</h2>

      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Resume</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {pendingStudents.map((student) => (
            <tr key={student._id}>
              <td>
                {student.firstName} {student.lastName}
              </td>

              <td>{student.email}</td>

              <td>
                {student.resumeUrl ? (
                  <a
                    href={`http://localhost:5000/${student.resumeUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Resume
                  </a>
                ) : (
                  "No resume"
                )}
              </td>

              <td>
                {student.resumeStatus === "approved" && (
                  <span className="approved">Approved</span>
                )}
                {student.resumeStatus === "rejected" && (
                  <span className="rejected">Rejected</span>
                )}
                {student.resumeStatus === "pending" && "Pending"}
              </td>

              <td>
                {student.resumeStatus === "pending" && (
                  <>
                    <button
                      className="approve"
                      onClick={() => approveResume(student._id)}
                    >
                      Approve
                    </button>

                    <button
                      className="reject"
                      onClick={() => rejectResume(student._id)}
                    >
                      Reject
                    </button>
                  </>
                )}

                {student.resumeStatus === "approved" && (
                  <span className="approved">✔ Approved</span>
                )}

                {student.resumeStatus === "rejected" && (
                  <span className="rejected">✖ Rejected</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PendingResumes;
