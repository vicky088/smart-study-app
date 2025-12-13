import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  topicId: { type: String },
  subjectId: { type: String },
  title: { type: String },
  type: { type: String }, 
  allocatedHours: { type: Number, default: 0 },
  notes: { type: String, default: "" },
  isCompleted: { type: Boolean, default: false }
}, { _id: false });

const DaySchema = new mongoose.Schema({
  date: { type: Date },
  totalAllocatedHours: { type: Number, default: 0 },
  tasks: [TaskSchema]
}, { _id: false });

const StudyPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  generatedForRange: { type: String },
  totalDays: { type: Number },
  dailyStudyHours: { type: Number },
  studyMode: { type: String },
  createdAt: { type: Date, default: Date.now },
  schedule: [DaySchema],
  summary: {
    totalTopicsScheduled: Number,
    totalHoursAllocated: Number
  },
  isActive: { type: Boolean, default: true }
});

export default mongoose.model("StudyPlan", StudyPlanSchema);