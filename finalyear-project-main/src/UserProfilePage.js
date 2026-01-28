import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./UserProfilePage.css";

function UserProfilesPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Protect route and fetch users
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "admin") {
      alert("Unauthorized access");
      navigate("/login");
      return;
    }

    fetchUsers();
  }, [navigate]);

  // Fetch all users from backend
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/users"); // backend route
      setUsers(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      setLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${userId}`);
      alert("User deleted successfully!");
      fetchUsers(); // refresh the list
    } catch (err) {
      console.error("Failed to delete user:", err);
      alert("Failed to delete user");
    }
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="admin-page">
      <h1 className="admin-title">All User Profiles</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div className="user-grid">
          {users.map((user) => (
            <div key={user._id} className="user-card">
              <h3>
                {user.firstName} {user.lastName} ({user.role})
              </h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone || "-"}</p>
              <p><strong>Skills:</strong> {user.skills || "-"}</p>
              <p><strong>Area of Interest:</strong> {user.areaOfInterest || "-"}</p>
              <p><strong>Batch:</strong> {user.batch || "-"}</p>
              <p><strong>Resume Status:</strong> {user.resumeStatus}</p>

              {user.resumeUrl && (
                <p>
                  <strong>Resume:</strong>{" "}
                  <a href={`http://localhost:5000${user.resumeUrl}`} target="_blank" rel="noreferrer">
                    View File
                  </a>
                </p>
              )}

              <button className="delete-btn" onClick={() => deleteUser(user._id)}>
                Delete User
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserProfilesPage;
