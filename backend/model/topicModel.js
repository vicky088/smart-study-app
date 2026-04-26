import mongoose from "mongoose";

const topicSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject", // Link to the Subject Schema
    required: [true, "Topic must belong to a subject"],
  },
  title: {
    type: String,
    required: [true, "Please enter a topic title"],
    trim: true,
  },
  estimatedHours: {
    type: Number,
    default: 1,
  },
  hoursCompleted: {
    type: Number,
    default: 0,
  },
  dueDate: {
    type: Date,
  },
  confidenceLevel: {
    type: Number,
    min: 1,
    max: 5,
    default: 3,
  },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Medium",
  },
  practiceType: {
    type: String,
    enum: ["Problem Solving", "Reading", "Project", "Revision", "Theory"],
    default: "Problem Solving",
  },
  problemsToSolve: {
    type: Number,
    default: 0,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  tags: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


export const Topic = mongoose.model("Topic", topicSchema);