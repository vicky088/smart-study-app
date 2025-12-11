import { Subject } from "../model/subjectModel.js";
import { Topic } from "../model/topicModel.js";
import { catchAsyncErr } from "../middleware/catchasyncErr.js";
import { ErrorHandler } from "../middleware/err.js";

export const createSubject = catchAsyncErr(async (req, res, next) => {
  const { name, color, startDate, endDate } = req.body;

  if (!name || !startDate || !endDate) {
    return next(new ErrorHandler("Please provide name, start date, and end date", 400));
  }

  const newSubject = await Subject.create({
    name,
    color,
    startDate,
    endDate,
    user: req.user.id,
  });

  res.status(201).json({
    success: true,
    subject: newSubject,
  });
});

export const getAllSubjects = catchAsyncErr(async (req, res, next) => {
  const subjects = await Subject.find({ user: req.user.id }).sort({ createdAt: -1 });
// ye niche wala code progress and topic ko add karne ke liye
  const subjectsWithStats = await Promise.all(
    subjects.map(async (subjectDoc) => {
      const subject = subjectDoc.toObject();
      const totalTopics = await Topic.countDocuments({ subject: subject._id });
      const completedTopics = await Topic.countDocuments({ 
        subject: subject._id, 
        isCompleted: true 
      });
      // if totaltopic 10 h to compelete 1 to precentage will be 90
      const progress = totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100);

      return {
        ...subject,
        topicsCount: totalTopics,
        progress: progress,
      };
    })
  );

  res.status(200).json({
    success: true,
    count: subjectsWithStats.length,
    subjects: subjectsWithStats,
  });
});

export const getSubjectDetails = catchAsyncErr(async (req, res, next) => {
  const subject = await Subject.findOne({ _id: req.params.id, user: req.user.id });

  if (!subject) {
    return next(new ErrorHandler("Subject not found", 404));
  }

  res.status(200).json({
    success: true,
    subject,
  });
});

export const updateSubject = catchAsyncErr(async (req, res, next) => {
  let subject = await Subject.findOne({ _id: req.params.id, user: req.user.id });

  if (!subject) {
    return next(new ErrorHandler("Subject not found", 404));
  }

  subject = await Subject.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });

  res.status(200).json({
    success: true,
    subject,
  });
});

export const deleteSubject = catchAsyncErr(async (req, res, next) => {
  const subject = await Subject.findOne({ _id: req.params.id, user: req.user.id });

  if (!subject) {
    return next(new ErrorHandler("Subject not found", 404));
  }

  await Topic.deleteMany({ subject: subject._id });

  await subject.deleteOne();

  res.status(200).json({
    success: true,
    message: "Subject and its topics deleted successfully",
  });
});