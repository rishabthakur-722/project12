const express = require("express");
const {
  enrollCourse,
  getMyCourses,
  updateProgress,
} = require("../controllers/enrollController");

const router = express.Router();

const { protect } = require("../middleware/auth");

// All routes are private and generally for students
router.use(protect);

router.get("/my-courses", getMyCourses);
router.post("/:courseId", enrollCourse);
router.put("/:id/progress", updateProgress);

module.exports = router;
