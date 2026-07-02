import { Router } from "express";
import {
  createPostController,
  getAllPostController,
  getCountPostController,
  getSinglePostController,
  deletePostController,
  updatePostController,
  updatePostImageController,
  toggleLikeController,
} from "../controllers/postControllers.js";
import { verifyToken } from "../middleware/verifyToken.js";
import photoUpload from "../middleware/uploadPhoto.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = Router();
router.post(
  "/create",
  verifyToken,
  photoUpload.single("photo"),
  createPostController,
);

router.get("", getAllPostController);
router.get("/count", getCountPostController);
router.get("/:id", validateObjectId, getSinglePostController);
router.delete(
  "/delete/:id",
  validateObjectId,
  verifyToken,
  deletePostController,
);
router.put("/update/:id", validateObjectId, verifyToken, updatePostController);
router.put(
  "/update/upload/:id",
  validateObjectId,
  verifyToken,
  photoUpload.single("photo"),
  updatePostImageController,
);

router.put("/like/:id", validateObjectId, verifyToken, toggleLikeController);

export default router;
