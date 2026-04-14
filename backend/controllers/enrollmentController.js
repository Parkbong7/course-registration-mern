// controllers/enrollmentController.js
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const { sendEnrollmentEmail } = require("../config/email");

/**
 * @route   POST /api/enrollments
 * @desc    Enroll the logged-in student in a course
 * @access  Private (STUDENT)
 */
const enrollInCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body;
    if (!courseId) { res.status(400); throw new Error("Course ID is required"); }

    const course = await Course.findById(courseId);
    if (!course) { res.status(404); throw new Error("Course not found"); }

    const alreadyEnrolled = await Enrollment.findOne({ userId: req.user._id, courseId });
    if (alreadyEnrolled) { res.status(400); throw new Error("You are already enrolled in this course"); }

    await Enrollment.create({ userId: req.user._id, courseId });

    let emailSent = false;
    try {
      await sendEnrollmentEmail(req.user.email, req.user.name, course.title, course.instructor);
      emailSent = true;
    } catch (emailError) {
      console.error("⚠️  Email sending failed:", emailError.message);
    }

    res.status(201).json({
      message: emailSent
        ? "Enrollment successful! Confirmation email sent."
        : "Enrollment successful! (Email could not be sent.)",
      emailSent,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/enrollments/my
 * @desc    Student views their own enrolled courses
 * @access  Private (STUDENT)
 */
const getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.user._id }).populate("courseId");
    res.json(enrollments.map((e) => e.courseId));
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/enrollments/all
 * @desc    Admin views all enrollments
 * @access  Private (ADMIN)
 */
const getAllEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("userId", "name email role")
      .populate("courseId", "title instructor");
    res.json(enrollments);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/enrollments/my-students
 * @desc    Teacher views students enrolled in their assigned courses
 * @access  Private (TEACHER)
 */
const getMyStudents = async (req, res, next) => {
  try {
    // Find all courses assigned to this teacher
    const myCourses = await Course.find({ teacherId: req.user._id }).select("_id title instructor");
    const myCourseIds = myCourses.map((c) => c._id);

    // Find all enrollments for those courses
    const enrollments = await Enrollment.find({ courseId: { $in: myCourseIds } })
      .populate("userId", "name email")
      .populate("courseId", "title instructor");

    res.json(enrollments);
  } catch (error) {
    next(error);
  }
};

module.exports = { enrollInCourse, getMyEnrollments, getAllEnrollments, getMyStudents };
