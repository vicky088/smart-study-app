import express from "express";
import { 
  generateAndSavePlan, 
  getLatestPlan, 
  markTaskComplete 
} from "../controllers/schedulerController.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();


router.post("/generate", isAuthenticated, generateAndSavePlan);

router.get("/", isAuthenticated, getLatestPlan);

router.post("/mark-complete", isAuthenticated, markTaskComplete);

export default router;