import express from "express";
import {
  sendResetPasswordLink,
  getResetPasswordController,
  resetPasswordController,
} from "../controllers/passwordController.js";

const router = express.Router();

router.post("/reset-password-link", sendResetPasswordLink);
router.get("/reset-password/:userId/:token", getResetPasswordController);
router.post("/reset-password/:userId/:token", resetPasswordController);

export default router;
