const express = require("express");
const {
  getCourses,
  getCourse,
  createCourse,
  createModule,
  createLesson,
} = require("../controllers/courseController");

const router = express.Router();

const { protect, authorize } = require("../middleware/auth");

router
  .route("/")
  .get(getCourses)
  .post(protect, authorize("instructor", "admin"), createCourse);

router
  .route("/:id")
  .get(getCourse);

router
  .route("/:courseId/modules")
  .post(protect, authorize("instructor", "admin"), createModule);

// Using a slightly different pattern for nesting if needed, or keeping it flat
// Option 1: POST /api/courses/modules/:moduleId/lessons
// Option 2: router.post("/modules/:moduleId/lessons", ...)
// Let's create a separate route or handle it here
router
  .route("/modules/:moduleId/lessons")
  .post(protect, authorize("instructor", "admin"), createLesson);

module.exports = router;
