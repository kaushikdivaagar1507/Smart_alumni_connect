const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

//for alumni suggestions
//app.use("/api/alumni", require("./routes/Alumni"));
const alumniRoutes = require("./routes/Alumni");
app.use("/api/alumni", alumniRoutes);


//user profile in admin page
const adminRoutes = require("./routes/admin");
app.use("/api/admin", adminRoutes);


//for events
app.use("/api/events", require("./routes/EventRoutes"));


//  IMPORTANT: this must exist physically
app.use("/uploads", express.static("uploads"));

mongoose
  .connect("mongodb://127.0.0.1:27017/alumni_portal")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

//  MUST come AFTER middleware
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
