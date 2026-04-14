// routes/authRoutes.js
// Routes for user registration and login

const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");

// POST /api/auth/register — Register a new student
router.post("/register", registerUser);

// POST /api/auth/login — Login (student or admin)
router.post("/login", loginUser);

module.exports = router;
