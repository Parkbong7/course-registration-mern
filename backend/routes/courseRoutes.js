// routes/courseRoutes.js
const express = require("express");
const router = express.Router();
const {
  getAllCourses,
  getMyAssignedCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getAllTeachers,
} = require("../controllers/courseController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// GET  /api/courses/teachers       — Admin gets list of all teachers (for dropdown)
router.get("/teachers", protect, authorizeRoles("ADMIN"), getAllTeachers);

// GET  /api/courses/my-assigned    — Teacher sees their assigned courses
router.get("/my-assigned", protect, authorizeRoles("TEACHER"), getMyAssignedCourses);

// GET  /api/courses                — All authenticated users
router.get("/", protect, getAllCourses);

// GET  /api/courses/:id
router.get("/:id", protect, getCourseById);

// POST /api/courses                — Admin only
router.post("/", protect, authorizeRoles("ADMIN"), createCourse);

// PUT  /api/courses/:id            — Admin only
router.put("/:id", protect, authorizeRoles("ADMIN"), updateCourse);

// DELETE /api/courses/:id          — Admin only
router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteCourse);

module.exports = router;
