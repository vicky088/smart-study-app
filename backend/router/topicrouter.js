import express from "express";
import {
  createTopic,
  getTopicsBySubject,
  updateTopic,
  deleteTopic,
} from "../controllers/TopicController.js"
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/topic/new", isAuthenticated, createTopic);
router.get("/topics/:subjectId", isAuthenticated, getTopicsBySubject); 
router.put("/topic/:id", isAuthenticated, updateTopic);
router.delete("/topic/:id", isAuthenticated, deleteTopic);

export default router;