import express from "express";
import {
  getuser,
  login,
 
  logout,
  updatePassword,
  forgetPassword,
  resetPassword,
  signup,
googleAuth,
Getuser

} from "../controllers/UserController.js";
import { isAuthenticated } from "../middleware/auth.js";
const router = express.Router();

router.post("/login", login);
router.post("/logout", isAuthenticated, logout);
router.post("/google-login", googleAuth);
router.get("/me", isAuthenticated, Getuser);
router.put("/update/password", isAuthenticated, updatePassword);
router.post("/password/forget", forgetPassword);
router.put("/reset/password/:token", resetPassword);

router.post("/signup", signup);

export default router;
