import express from "express";
const router = express.Router();
import {
  login,
  signup,
 
  changePassword,
  sendOTP,
} from "../controllers/Auth.js";
import {
  resetPasswordToken,
  resetPassword,
} from "../controllers/resetPassword.js";

import { auth } from "../middleware/auth.js";

router.post("/login", login);

router.post("/signup", signup);

router.post("/sendotp", sendOTP);

router.post("/changepassword", auth, changePassword);

router.post("/reset-password-token", resetPasswordToken);

router.post("/reset-password", resetPassword);

export default router;
