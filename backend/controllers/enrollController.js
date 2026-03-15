const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// @desc    Enroll in a course
// @route   POST /api/enrollments/:courseId
// @access  Private (Student)
exports.enrollCourse = async (req, res, next) => {
  try {
    const courseId = req.params.courseId;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
    });

    res.status(201).json({
      success: true,
      data: enrollment,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, error: "Already enrolled in this course" });
    }
    next(err);
  }
};

// @desc    Get logged in user's enrolled courses
// @route   GET /api/enrollments/my-courses
// @access  Private (Student)
exports.getMyCourses = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate({
        path: "course",
        populate: { path: "instructor", select: "name email" }
      });

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update progress
// @route   PUT /api/enrollments/:id/progress
// @access  Private (Student)
exports.updateProgress = async (req, res, next) => {
  try {
    const { progress } = req.body;

    let enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ success: false, error: "Enrollment not found" });
    }

    // Verify ownership
    if (enrollment.student.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: "Not authorized to update this enrollment" });
    }

    enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { progress },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: enrollment,
    });
  } catch (err) {
    next(err);
  }
};
