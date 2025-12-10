import express from "express";
import {
  createSubject,
  getAllSubjects,
  updateSubject,
  deleteSubject,
  getSubjectDetails,
} from "../controllers/SubjectController.js"; 
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();


router.post("/subject/new", isAuthenticated, createSubject);


router.get("/subjects", isAuthenticated, getAllSubjects);


router.get("/subject/:id", isAuthenticated, getSubjectDetails);
router.put("/subject/:id", isAuthenticated, updateSubject);
router.delete("/subject/:id", isAuthenticated, deleteSubject);

export default router;