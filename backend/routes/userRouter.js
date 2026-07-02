import { Router } from "express";
import {
  deleteUserProfile,
  getAllUserProfile,
  getCountOfUser,
  getUserProfile,
  updateUserProfile,
  uploadUserPhotoProfile,
} from "../controllers/userController.js";
import validateObjectId from "../middleware/validateObjectId.js";
import {
  verifyToken,
  verifyTokenAndAdmin,
  verifyTokenAndOnlyUser,
  verifyTokenAndOnlyUserAndAdmin,
} from "../middleware/verifyToken.js";
import photoUpload from "../middleware/uploadPhoto.js";
const router = Router();

router.get("/profiles", verifyTokenAndAdmin, getAllUserProfile);
router.get("/profile/:id", getUserProfile);
router.get("/count", verifyTokenAndAdmin, getCountOfUser);
router.post(
  "/profile/upload",
  verifyToken,
  photoUpload.single("photo"),
  uploadUserPhotoProfile,
);

router.put(
  "/update/:id",
  validateObjectId,
  verifyTokenAndOnlyUser,
  updateUserProfile,
);
router.delete(
  "/delete/:id",
  validateObjectId,
  verifyTokenAndOnlyUserAndAdmin,
  deleteUserProfile,
);

export default router;
