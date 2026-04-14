// models/Enrollment.js
// Tracks which student enrolled in which course

const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the User document
      ref: "User",
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the Course document
      ref: "Course",
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent a student from enrolling in the same course twice
enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model("Enrollment", enrollmentSchema);
