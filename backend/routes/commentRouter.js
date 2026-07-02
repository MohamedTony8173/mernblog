import { Router } from "express";
import {
  createComment,
  deleteComment,
  getAllComment,
  updateComment,
} from "../controllers/commentController.js";
import { verifyToken, verifyTokenAndAdmin } from "../middleware/verifyToken.js";
import validateObjectId from "../middleware/validateObjectId.js";
const router = Router();

router.post("/create", verifyToken, createComment);
router.get("/all", verifyTokenAndAdmin, getAllComment);
router.delete("/delete/:id", validateObjectId, verifyToken, deleteComment);
router.put("/update/:id", validateObjectId, verifyToken, updateComment);

export default router;
