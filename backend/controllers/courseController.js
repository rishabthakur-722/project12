const Course = require("../models/Course");
const Module = require("../models/Module");
const Lesson = require("../models/Lesson");

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
exports.getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().populate("instructor", "name email");

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single course with modules and lessons
// @route   GET /api/courses/:id
// @access  Public (Overview) / Private (Content)
exports.getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    // Get modules for this course
    const modules = await Module.find({ course: req.params.id }).sort("order");

    // Get lessons for each module
    const modulesWithLessons = await Promise.all(
      modules.map(async (mod) => {
        const lessons = await Lesson.find({ module: mod._id }).sort("order");
        return {
          ...mod.toObject(),
          lessons,
        };
      })
    );

    res.status(200).json({
      success: true,
      data: {
        course,
        modules: modulesWithLessons,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create course
// @route   POST /api/courses
// @access  Private (Instructor/Admin)
exports.createCourse = async (req, res, next) => {
  try {
    // Add user as instructor
    req.body.instructor = req.user.id;

    const course = await Course.create(req.body);

    res.status(201).json({
      success: true,
      data: course,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Module
// @route   POST /api/courses/:courseId/modules
// @access  Private (Instructor/Admin)
exports.createModule = async (req, res, next) => {
  try {
    req.body.course = req.params.courseId;

    // Verify course exists and belongs to instructor
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({ success: false, error: "Not authorized to modify this course" });
    }

    const moduleCount = await Module.countDocuments({ course: req.params.courseId });
    req.body.order = moduleCount + 1;

    const mod = await Module.create(req.body);

    res.status(201).json({
      success: true,
      data: mod,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create Lesson
// @route   POST /api/modules/:moduleId/lessons
// @access  Private (Instructor/Admin)
exports.createLesson = async (req, res, next) => {
  try {
    req.body.module = req.params.moduleId;

    // Verify module exists
    const mod = await Module.findById(req.params.moduleId).populate("course");
    if (!mod) {
      return res.status(404).json({ success: false, error: "Module not found" });
    }

    // Verify course belongs to instructor
    if (mod.course.instructor.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(401).json({ success: false, error: "Not authorized to modify this course" });
    }

    const lessonCount = await Lesson.countDocuments({ module: req.params.moduleId });
    req.body.order = lessonCount + 1;

    const lesson = await Lesson.create(req.body);

    res.status(201).json({
      success: true,
      data: lesson,
    });
  } catch (err) {
    next(err);
  }
};
