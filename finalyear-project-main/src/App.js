import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import SignupChoice from "./SignupChoice";
import StudentSignup from "./StudentSignup";
import AlumniSignup from "./AlumniSignup";
import AdminLogin from "./AdminLogin";
import StudentHome from "./StudentHome"; // ADD THIS
import StudentProfile from "./StudentProfile";
import AdminDashboard from "./AdminDashboard";
import PendingResumes from "./PendingResumes";
import AlumniHome from "./AlumniHome";
import AlumniProfile from "./AlumniProfile";
import PostEvent from "./PostEvent";
import AlumniSugeesions from "./AlumniSugessions";
import UserProfilesPage from "./UserProfilePage";
import AdminEvents from "./AdminEvents";

function App() {
  return (
    <Router>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Signup */}
        <Route path="/signup" element={<SignupChoice />} />
        <Route path="/signup/student" element={<StudentSignup />} />
        <Route path="/signup/alumni" element={<AlumniSignup />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />


        {/*  Student Dashboard */}
        <Route path="/student/home" element={<StudentHome />} />

        <Route path="/student-profile" element={<StudentProfile />} />

        {/*pending resumes*/}
        <Route path="/admin/pending-resumes" element={<PendingResumes />} />

        <Route path ="/alumni/home" element = {<AlumniHome/>}/>
        <Route path="/alumni-profile" element={<AlumniProfile />} />

        <Route path = "post-event" element= {<PostEvent/>}/>

        <Route path = "/alumni-suggestions" element = {< AlumniSugeesions/>} />


        <Route path = "/admin/userprofiles" element = {<UserProfilesPage/>}/>

        <Route path = "/admin/alumnievents" element = {<AdminEvents/>}/>
      </Routes>
    </Router>
  );
}

export default App;


