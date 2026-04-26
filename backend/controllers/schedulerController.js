import axios from "axios";
import mongoose from "mongoose";
import StudyPlan from "../model/studyPlanModel.js"; 
import { Topic } from "../model/topicModel.js"; 
import { catchAsyncErr } from "../middleware/catchasyncErr.js";
import { ErrorHandler } from "../middleware/err.js";

const PYTHON_URL = process.env.PYTHON_SCHEDULER_URL || "http://localhost:8000/generate-plan";

const normDateStr = (d) => new Date(d).toISOString().split('T')[0];

export const generateAndSavePlan = catchAsyncErr(async (req, res, next) => {
  const payload = req.body;

  if (!payload.userId && req.user) {
    payload.userId = req.user.id;
  }

  console.log("📅 Plan generation request received:");
  console.log("   Topics count:", payload.topics?.length || 0);
  console.log("   Days:", payload.totalDays);
  console.log("   Daily hours:", payload.dailyStudyHours);
  console.log("   Study mode:", payload.studyMode);

  if (!payload.topics || payload.topics.length === 0) {
    console.error("❌ No topics provided for schedule generation");
    return next(new ErrorHandler("No topics provided for schedule generation", 400));
  }

  try {
    console.log("🔄 Sending request to Python Scheduler at:", PYTHON_URL);
    const pythonResp = await axios.post(PYTHON_URL, payload, {
      headers: { "Content-Type": "application/json" }
    });

    console.log("✅ Python Scheduler response received");

    if (!pythonResp || !pythonResp.data) {
      return next(new ErrorHandler("Scheduler service returned empty response", 500));
    }

    const planData = pythonResp.data;
    
    const newScheduleDays = planData.schedule.map(d => ({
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
    }));

    const existingPlan = await StudyPlan.findOne({ user: req.user.id }).sort({ createdAt: -1 });

    let finalSchedule = [];
    const todayStr = normDateStr(new Date());

    if (existingPlan && existingPlan.schedule) {
      const pastHistory = existingPlan.schedule.filter(day => {
        const dayDateStr = normDateStr(day.date);
        return dayDateStr < todayStr;
      });
      finalSchedule = [...pastHistory];
    }

    finalSchedule = [...finalSchedule, ...newScheduleDays];

    const plan = await StudyPlan.create({
      user: req.user.id,
      generatedForRange: planData.generatedForRange,
      totalDays: finalSchedule.length,
      dailyStudyHours: planData.dailyStudyHours,
      studyMode: payload.studyMode || "balanced",
      schedule: finalSchedule,
      summary: planData.summary
    });

    console.log("✅ Study plan saved to database");

    res.status(201).json({
      success: true,
      message: "Study plan generated and saved successfully",
      plan
    });

  } catch (error) {
    console.error("❌ Schedule generation error:", error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error("   Python Scheduler Service is not running at", PYTHON_URL);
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

  const targetDateStr = normDateStr(date);
  const day = plan.schedule.find(d => {
    const dayDateStr = normDateStr(d.date);
    return dayDateStr === targetDateStr;
  });

  if (!day) {
    console.error(`❌ Date not found. Looking for: ${targetDateStr}`);
    console.error(`   Available dates:`, plan.schedule.map(d => normDateStr(d.date)));
    return next(new ErrorHandler(`Date ${targetDateStr} not found in schedule`, 404));
  }

  const task = day.tasks.find(t => t.topicId === topicId);
  if (!task) {
    console.error(`❌ Task not found. Looking for topicId: ${topicId}`);
    console.error(`   Available tasks:`, day.tasks.map(t => t.topicId));
    return next(new ErrorHandler("Task not found", 404));
  }

  const isNowComplete = !task.isCompleted;
  task.isCompleted = isNowComplete;

  let topicProgress = 0;
  
  if (mongoose.Types.ObjectId.isValid(topicId)) {
    const topic = await Topic.findById(topicId);
    
    if (topic) {
      if (isNowComplete) {
        topic.hoursCompleted = (topic.hoursCompleted || 0) + task.allocatedHours;
      } else {
        topic.hoursCompleted = Math.max(0, (topic.hoursCompleted || 0) - task.allocatedHours);
      }

      if (topic.hoursCompleted >= topic.estimatedHours) {
        topic.isCompleted = true;
      } else {
        topic.isCompleted = false;
      }
      
      await topic.save();
      topicProgress = topic.hoursCompleted;
      console.log(`✅ Topic progress updated: ${topic.title} - ${topic.hoursCompleted}/${topic.estimatedHours}h`);
    } 
  } 

  await plan.save();
  
  console.log(`✅ Task marked as ${isNowComplete ? 'completed' : 'incomplete'}: ${task.title}`);

  res.status(200).json({
    success: true,
    message: isNowComplete ? "Task completed" : "Task unchecked",
    task,
    topicProgress,
    plan 
  });
});