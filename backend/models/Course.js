const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please add a course title"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Please add a description"],
  },
  instructor: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  price: {
    type: Number,
    default: 0,
  },
  thumbnail: {
    type: String,
    default: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3", // Fallback placeholder
  },
  category: {
    type: String,
    required: [true, "Please add a category"],
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("Course", CourseSchema);
