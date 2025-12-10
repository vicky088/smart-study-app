import express from 'express'
import { Topic } from "../model/topicModel.js";
import { Subject } from "../model/subjectModel.js";
import { catchAsyncErr } from "../middleware/catchasyncErr.js";
import { ErrorHandler } from "../middleware/err.js";


export const createTopic = catchAsyncErr(async (req, res, next) => {
  const {
    subjectId, 
    title,
    estimatedHours,
    dueDate,
    confidenceLevel,
    difficulty,
    practiceType,
    problemsToSolve,
  } = req.body;


  const subject = await Subject.findOne({ _id: subjectId, user: req.user.id });
  
  if (!subject) {
    return next(new ErrorHandler("Subject not found or does not belong to you", 404));
  }


  const newTopic = await Topic.create({
    user: req.user.id,
    subject: subjectId,
    title,
    estimatedHours,
    dueDate,
    confidenceLevel,
    difficulty,
    practiceType,
    problemsToSolve: practiceType === "Problem Solving" ? problemsToSolve : 0,
  });

  res.status(201).json({
    success: true,
    topic: newTopic,
  });
});


export const getTopicsBySubject = catchAsyncErr(async (req, res, next) => {
  const { subjectId } = req.params;


  const subject = await Subject.findOne({ _id: subjectId, user: req.user.id });
  if (!subject) {
    return next(new ErrorHandler("Subject not found", 404));
  }

  const topics = await Topic.find({ subject: subjectId, user: req.user.id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: topics.length,
    topics,
  });
});


export const updateTopic = catchAsyncErr(async (req, res, next) => {
  let topic = await Topic.findOne({ _id: req.params.id, user: req.user.id });

  if (!topic) {
    return next(new ErrorHandler("Topic not found", 404));
  }

  topic = await Topic.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });

  res.status(200).json({
    success: true,
    topic,
  });
});

// Delete Topic
export const deleteTopic = catchAsyncErr(async (req, res, next) => {
  const topic = await Topic.findOne({ _id: req.params.id, user: req.user.id });

  if (!topic) {
    return next(new ErrorHandler("Topic not found", 404));
  }

  await topic.deleteOne();

  res.status(200).json({
    success: true,
    message: "Topic deleted successfully",
  });
});