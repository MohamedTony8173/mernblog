import { User, validationUserUpdate } from "../models/User.js";
import bcrypt from "bcryptjs";
import path from "path";
import {
  cloudinaryUploadImage,
  cloudinaryRemoveImage,
  cloudinaryRemoveMultipleImage,
} from "../utils/cloudinary.js";
import fs from "fs";
import { Comment } from "../models/Comment.js";
import { Post } from "../models/Post.js";
/** =============================
 * @description get all user profile
 * @router      /api/users/profiles
 * @method      get
 * @access      private (isAdmin)
 *==============================**/
const getAllUserProfile = async (req, res) => {
  const users = await User.find().select("-password").populate("posts");
  return res.status(200).json(users);
};

/** =============================
 * @description count all user
 * @router      /api/users/count
 * @method      get
 * @access      private (only Admin)
 *==============================**/
const getCountOfUser = async (req, res) => {
  const users = await User.find().countDocuments();
  return res.status(200).json(users);
};

/** =============================
 * @description get  user profile
 * @router      /api/users/profile/:id
 * @method      get
 * @access      public
 *==============================**/
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.params.id)
    .select("-password")
    .populate("posts");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json(user);
};

/** =============================
 * @description update  user profile
 * @router      /api/users/profile/:id
 * @method      put
 * @access      private
 *==============================**/
const updateUserProfile = async (req, res) => {
  try {
    // validation input
    const { error } = validationUserUpdate(req.body);
    if (error) {
      return res.status(404).json({ message: error.details[0].message });
    }
    // check  and hash password
    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      req.body.password = await bcrypt.hash(req.body.password);
    }

    // check if user exist or not
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          username: req.body.username,
          email: req.body.email,
          password: req.body.password,
          bio: req.body.bio,
        },
      },
      { returnDocument: "after" },
    );
    return res.status(200).json(user).select("-password").populate("posts");
  } catch (error) {
    return res.status(404).json({ message: "User not found" });
  }
};

/** =============================
 * @description upload photo user profile
 * @router      /api/users/profile/:id
 * @method      post
 * @access      private only user
 *==============================**/
const uploadUserPhotoProfile = async (req, res) => {
  // validate file
  if (!req.file) {
    return res.status(400).json({ message: "No file Provided " });
  }
  // get the path to the image
  const imagePath = path.join(
    import.meta.dirname,
    `../images/${req.file.filename}`,
  );

  // upload to cloudinary
  const result = await cloudinaryUploadImage(imagePath);
  //get user from db
  const user = await User.findById(req.user.id);
  //delete old image if exist
  if (user.profilePhoto.publicId !== null) {
    await cloudinaryRemoveImage(user.profilePhoto.publicId);
  }
  //change the profilePhoto field in db
  user.profilePhoto = {
    url: result.secure_url,
    publicId: result.public_id,
  };
  await user.save();
  // send response to client
  return res
    .status(200)
    .json({
      message: "image uploaded success",
      profilePhoto: { url: result.secure_url, publicId: result.public_id },
    })
    .populate("profilePhoto");
  // remove image from server
  fs.unlinkSync(imagePath);
};

/** =============================
 * @description delete user profile(account)
 * @router      /api/users/profile/:id
 * @method      delete
 * @access      private only user or admin
 *==============================**/
const deleteUserProfile = async (req, res) => {
  try {
    // get user from db
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    // get all post from db
    const posts = await Post.find({ user: user._id });
    // get public id from the post
    const publicIds = posts?.map((post) => post.image.publicId);
    // delete all post image from cloudinary
    if (publicIds?.length > 0) {
      await cloudinaryRemoveMultipleImage(publicIds);
    }
    // delete profile picture from cloudinary
    if (user.profilePhoto.publicId !== null) {
      await cloudinaryRemoveImage(user.profilePhoto.publicId);
    }
    // delete user post and comments
    await Post.deleteMany({ user: user._id });
    await Comment.deleteMany({ user: user._id });
    // delete user himself
    await User.findByIdAndDelete(req.params.id);
    // send response to client
    return res.status(200).json({ message: "your profile has deleted" });
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong" });
  }
};

// export
export {
  getAllUserProfile,
  getUserProfile,
  updateUserProfile,
  getCountOfUser,
  uploadUserPhotoProfile,
  deleteUserProfile,
};
