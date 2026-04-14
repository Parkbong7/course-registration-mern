// routes/enrollmentRoutes.js
const express = require("express");
const router = express.Router();
const {
  enrollInCourse,
  getMyEnrollments,
  getAllEnrollments,
  getMyStudents,
} = require("../controllers/enrollmentController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// POST /api/enrollments            — Student enrolls in a course
router.post("/", protect, authorizeRoles("STUDENT"), enrollInCourse);

// GET  /api/enrollments/my         — Student views their enrolled courses
router.get("/my", protect, authorizeRoles("STUDENT"), getMyEnrollments);

// GET  /api/enrollments/all        — Admin views all enrollments
router.get("/all", protect, authorizeRoles("ADMIN"), getAllEnrollments);

// GET  /api/enrollments/my-students — Teacher views students in their courses
router.get("/my-students", protect, authorizeRoles("TEACHER"), getMyStudents);

module.exports = router;
