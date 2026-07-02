import { Router } from "express";
import {
  loginUserController,
  registerUserController,
  verifyUserAccountController,
} from "../controllers/authController.js";

const router = Router();

router.post("/register", registerUserController);
router.post("/login", loginUserController);
//  /api/auth/:userId/verify/:token
router.get("/:userId/verify/:token", verifyUserAccountController);

export default router;
