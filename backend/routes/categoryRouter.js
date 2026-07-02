import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategory,
} from "../controllers/categoryController.js";
import { verifyTokenAndAdmin } from "../middleware/verifyToken.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = Router();

router.post("/create", verifyTokenAndAdmin, createCategory);
router.delete(
  "/delete/:id",
  validateObjectId,
  verifyTokenAndAdmin,
  deleteCategory,
);
router.get("/all", getAllCategory);

export default router;
