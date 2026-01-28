// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./AdminDashboard.css";

// function AdminDashboard() {
//   const navigate = useNavigate();
//   const [pendingResumes, setPendingResumes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Check admin login and fetch pending resumes
//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user || user.role !== "admin") {
//       alert("Unauthorized access");
//       navigate("/login");
//       return;
//     }

//     fetchPendingResumes();
//   }, [navigate]);

//   // Fetch all students with resumeStatus: "pending"
//   const fetchPendingResumes = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("/api/users/admin/pending-resumes"); // ✅ make sure this matches backend
//       setPendingResumes(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Fetch pending resumes error:", err);
//       alert("Failed to fetch pending resumes");
//       setLoading(false);
//     }
//   };

//   // Approve a resume
//   const approveResume = async (studentId) => {
//     try {
//       const adminUser = JSON.parse(localStorage.getItem("user"));

//       await axios.put(`/api/users/admin/approve-resume/${studentId}`, {
//         adminId: adminUser._id,
//       });

//       alert("Resume approved successfully!");
//       fetchPendingResumes(); // refresh list
//     } catch (err) {
//       console.error("Approval error:", err);
//       alert("Failed to approve resume");
//     }
//   };

//   if (loading) return <p>Loading pending resumes...</p>;

//   return (
//     <div className="admin-page">
//       <h1>Admin Dashboard</h1>

//       {pendingResumes.length === 0 && <p>No pending resumes</p>}

//       <div className="resume-list">
//         {pendingResumes.map((student) => (
//           <div key={student._id} className="resume-card">
//             <h3>{student.firstName} {student.lastName}</h3>
//             <p>Email: {student.email}</p>
//             <p>Skills: {student.skills || "-"}</p>
//             <p>Area of Interest: {student.areaOfInterest || "-"}</p>

//             {student.resume ? (
//               <a href={`/${student.resume}`} target="_blank" rel="noreferrer">
//                 View Resume
//               </a>
//             ) : (
//               <p>No resume uploaded</p>
//             )}

//             <button onClick={() => approveResume(student._id)}>Approve</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    // 🔐 Protect admin route
    if (!user || user.role !== "admin") {
      alert("Unauthorized access");
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Welcome Admin </h1>

      <div className="admin-cards">
        {/* Card 1 */}
        <div className="admin-card" onClick={() => navigate("/admin/userprofiles")}>
          <h2>view user profiles</h2>
          <p>See all user profiles</p>
        </div>

        {/* Card 2 */}
        <div
          className="admin-card"
          onClick={() => navigate("/admin/pending-resumes")}
        >
          <h2> Pending Approvals</h2>
          {/*<button onClick={() => navigate("/admin/pending-resumes")}>
                Pending Resumes
              </button>*/}

          <p>Approve student Interview Exprience</p>
        </div>

        {/* Card 3 */}
        <div
          className="admin-card"
          onClick={() => navigate("/admin/alumnievents")}
        >
          <h2>Posted Events From Alumni's</h2>
          <p>Events from alumni</p>
        </div>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;
