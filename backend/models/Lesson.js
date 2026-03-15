const mongoose = require("mongoose");

const LessonSchema = new mongoose.Schema({
  module: {
    type: mongoose.Schema.ObjectId,
    ref: "Module",
    required: true,
  },
  title: {
    type: String,
    required: [true, "Please add a lesson title"],
    trim: true,
  },
  contentType: {
    type: String,
    enum: ["video", "text"],
    default: "text",
  },
  content: {
    type: String, // Can be Markdown text or a Video URL (YouTube/Vimeo)
    required: [true, "Please add lesson content"],
  },
  order: {
    type: Number,
    required: true,
    default: 0,
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("Lesson", LessonSchema);
