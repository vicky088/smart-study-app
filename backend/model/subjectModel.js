import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: [true, "Please enter a subject name"],
    trim: true,
  },
  color: {
    type: String,
    default: "blue",
  },
  startDate: {
    type: Date,
    default: Date.now,
    required: true,
  },
  endDate: {
    type: Date,
    required: [true, "Please select an ending date"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


subjectSchema.index({ endDate: 1 }, { expireAfterSeconds: 0 });


export const Subject = mongoose.model("Subject", subjectSchema);