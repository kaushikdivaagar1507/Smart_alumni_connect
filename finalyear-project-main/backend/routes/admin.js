// routes/admin.js
const express = require("express");
const router = express.Router();
const Signup = require("../models/signup");

// GET all users
router.get("/users", async (req, res) => {
  try {
    const users = await Signup.find(); // fetch all users
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

// DELETE user by ID
router.delete("/users/:id", async (req, res) => {
  try {
    await Signup.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete user" });
  }
});

module.exports = router;
