import axios from "axios";
import mongoose from "mongoose";
import StudyPlan from "../model/studyPlanModel.js"; 
import { Topic } from "../model/topicModel.js"; 
import { catchAsyncErr } from "../middleware/catchasyncErr.js";
import { ErrorHandler } from "../middleware/err.js";

const PYTHON_URL = process.env.PYTHON_SCHEDULER_URL || "http://localhost:8000/generate-plan";

// Helper to normalize date to string YYYY-MM-DD
const normDateStr = (d) => new Date(d).toISOString().split('T')[0];

export const generateAndSavePlan = catchAsyncErr(async (req, res, next) => {
  const payload = req.body;

  if (!payload.userId && req.user) {
    payload.userId = req.user.id;
  }

  try {
    console.log(`[Scheduler] Requesting plan for user: ${payload.userId}`);

    const pythonResp = await axios.post(PYTHON_URL, payload, {
      headers: { "Content-Type": "application/json" }
    });

    if (!pythonResp || !pythonResp.data) {
      return next(new ErrorHandler("Scheduler service returned empty response", 500));
    }

    const planData = pythonResp.data;

    const plan = await StudyPlan.create({
      user: req.user.id,
      generatedForRange: planData.generatedForRange,
      totalDays: planData.totalDays,
      dailyStudyHours: planData.dailyStudyHours,
      studyMode: payload.studyMode || "balanced",
      schedule: planData.schedule.map(d => ({
        date: new Date(d.date),
        totalAllocatedHours: d.totalAllocatedHours,
        tasks: d.tasks.map(t => ({
          topicId: t.topicId,
          subjectId: t.subjectId,
          title: t.title,
          type: t.type,
          allocatedHours: t.allocatedHours,
          notes: t.notes,
          isCompleted: false 
        }))
      })),
      summary: planData.summary
    });

    res.status(201).json({
      success: true,
      message: "Study plan generated and saved successfully",
      plan
    });

  } catch (error) {
    console.error("[Scheduler] Error:", error.message);
    if (error.code === 'ECONNREFUSED') {
      return next(new ErrorHandler("Scheduler Service is offline. Please try again later.", 503));
    }
    return next(new ErrorHandler(error.message, 500));
  }
});

export const getLatestPlan = catchAsyncErr(async (req, res, next) => {
  const plan = await StudyPlan.findOne({ user: req.user.id }).sort({ createdAt: -1 });

  if (!plan) {
    return res.status(200).json({ success: true, plan: null });
  }

  res.status(200).json({
    success: true,
    plan
  });
});

export const markTaskComplete = catchAsyncErr(async (req, res, next) => {
  const { planId, date, topicId } = req.body;

  if (!planId || !date || !topicId) {
    return next(new ErrorHandler("Missing required fields", 400));
  }

  const plan = await StudyPlan.findOne({ _id: planId, user: req.user.id });
  if (!plan) return next(new ErrorHandler("Plan not found", 404));

  // Normalize date comparison
  const targetDateStr = normDateStr(date);
  const day = plan.schedule.find(d => normDateStr(d.date) === targetDateStr);

  if (!day) return next(new ErrorHandler(`Date ${targetDateStr} not found in schedule`, 404));

  const task = day.tasks.find(t => t.topicId === topicId);
  if (!task) return next(new ErrorHandler("Task not found", 404));

  // Toggle Status
  const isNowComplete = !task.isCompleted;
  task.isCompleted = isNowComplete;

  let topicProgress = 0;
  
  // Update Topic Stats
  if (mongoose.Types.ObjectId.isValid(topicId)) {
    const topic = await Topic.findById(topicId);
    
    if (topic) {
      if (isNowComplete) {
        topic.hoursCompleted = (topic.hoursCompleted || 0) + task.allocatedHours;
      } else {
        topic.hoursCompleted = Math.max(0, (topic.hoursCompleted || 0) - task.allocatedHours);
      }

      // Mark topic fully complete if hours met
      if (topic.hoursCompleted >= topic.estimatedHours) {
        topic.isCompleted = true;
      } else {
        topic.isCompleted = false;
      }
      
      await topic.save();
      topicProgress = topic.hoursCompleted;
    } 
  } 

  await plan.save();

  // Return the FULL updated plan so frontend matches backend perfectly
  res.status(200).json({
    success: true,
    message: isNowComplete ? "Task completed" : "Task unchecked",
    task,
    topicProgress,
    plan 
  });
});