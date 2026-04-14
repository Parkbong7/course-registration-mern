// controllers/courseController.js
const Course = require("../models/Course");
const User = require("../models/User");

/**
 * @route   GET /api/courses
 * @desc    Get all courses (with teacher info populated)
 * @access  Private (ALL roles)
 */
const getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate("teacherId", "name email")
      .sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/my-assigned
 * @desc    Get courses assigned to the logged-in teacher
 * @access  Private (TEACHER)
 */
const getMyAssignedCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ teacherId: req.user._id })
      .populate("teacherId", "name email")
      .sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/:id
 * @access  Private (ALL roles)
 */
const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate("teacherId", "name email");
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/courses
 * @desc    Create a new course — Admin only
 * @access  Private (ADMIN)
 */
const createCourse = async (req, res, next) => {
  try {
    const { title, description, instructor, duration, prerequisites, teacherId } = req.body;

    if (!title || !description || !instructor || !duration) {
      res.status(400);
      throw new Error("Please provide title, description, instructor, and duration");
    }

    // If a teacherId is provided, verify they are actually a TEACHER
    if (teacherId) {
      const teacher = await User.findById(teacherId);
      if (!teacher || teacher.role !== "TEACHER") {
        res.status(400);
        throw new Error("Invalid teacher selected");
      }
    }

    const course = await Course.create({
      title, description, instructor, duration,
      prerequisites: prerequisites || [],
      teacherId: teacherId || null,
    });

    res.status(201).json({ message: "Course created successfully", course });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/courses/:id
 * @desc    Update a course — Admin only
 * @access  Private (ADMIN)
 */
const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    const { title, description, instructor, duration, prerequisites, teacherId } = req.body;

    if (teacherId !== undefined) {
      if (teacherId) {
        const teacher = await User.findById(teacherId);
        if (!teacher || teacher.role !== "TEACHER") {
          res.status(400);
          throw new Error("Invalid teacher selected");
        }
      }
      course.teacherId = teacherId || null;
    }

    course.title        = title        || course.title;
    course.description  = description  || course.description;
    course.instructor   = instructor   || course.instructor;
    course.duration     = duration     || course.duration;
    course.prerequisites = prerequisites !== undefined ? prerequisites : course.prerequisites;

    const updatedCourse = await course.save();
    const populated = await updatedCourse.populate("teacherId", "name email");
    res.json({ message: "Course updated successfully", course: populated });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/courses/:id
 * @access  Private (ADMIN)
 */
const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }
    await course.deleteOne();
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/courses/teachers
 * @desc    Get all registered teachers (for admin dropdown)
 * @access  Private (ADMIN)
 */
const getAllTeachers = async (req, res, next) => {
  try {
    const teachers = await User.find({ role: "TEACHER" }).select("name email");
    res.json(teachers);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCourses,
  getMyAssignedCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getAllTeachers,
};
