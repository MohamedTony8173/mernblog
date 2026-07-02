import fs from "fs";
import path from "path";
import {
  Post,
  createPostValidate,
  updatePostValidate,
} from "../models/Post.js";
import {
  cloudinaryRemoveImage,
  cloudinaryUploadImage,
} from "../utils/cloudinary.js";

import { Comment } from "../models/Comment.js";
/** =============================
 * @description create new post
 * @router      /api/post/create
 * @method      POST
 * @access      private (user )
 *==============================**/
const createPostController = async (req, res) => {
  try {
    //validate image
    if (!req.file) {
      return res.status(400).json({ message: "image not provided" });
    }
    //validate data from user
    const { error } = createPostValidate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // upload photo
    const imagePath = path.join(
      import.meta.dirname,
      `../images/${req.file.filename}`,
    );
    const result = await cloudinaryUploadImage(imagePath);
    //create new post and save
    const post = await Post.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      user: req.user.id,
      image: {
        url: result.secure_url,
        publicId: result.public_id,
      },
    });

    // Populating the user details right after creation
    await post.populate("user", "username");

    // Send response to client
    return res.status(201).json({ post });
    // remove image from server
    fs.unlinkSync(imagePath);
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong!" });
  }
};

/** =============================
 * @description get all post
 * @router      /api/posts
 * @method      get
 * @access      public
 *==============================**/
const getAllPostController = async (req, res) => {
  const PAGE_PER_NUM = 3;
  const { page, category } = req.query;
  let posts;
  if (page) {
    posts = await Post.find()
      .skip((page - 1) * PAGE_PER_NUM)
      .limit(PAGE_PER_NUM)
      .sort({ createdAt: -1 })
      .populate("user", "-password");
  } else if (category) {
    posts = await Post.find({ category: category })
      .sort({ createdAt: -1 })
      .populate("user", "-password");
  } else {
    posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("user", "-password");
  }
  return res.status(200).json(posts);
};

/** =============================
 * @description get single post
 * @router      /api/posts/id
 * @method      get
 * @access      public
 *==============================**/
const getSinglePostController = async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate("user", "-password")
    .populate("comments");
  if (!post) {
    return res.status(404).json({ message: "post not found" });
  }
  return res.status(200).json(post);
};

/** =============================
 * @description get count posts
 * @router      /api/posts/count
 * @method      get
 * @access      public
 *==============================**/
const getCountPostController = async (req, res) => {
  const count = await Post.countDocuments();
  if (!count) {
    return res.status(404).json({ message: "0 post found " });
  }
  return res.status(200).json(count);
};

/** =============================
 * @description delete post
 * @router      /api/posts/id
 * @method      delete
 * @access      private (only admin or owner the post)
 *==============================**/
const deletePostController = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "post not found" });
  }
  if (req.user.isAdmin || req.user.id === post.user.toString()) {
    await Post.findByIdAndDelete(req.params.id);
    await cloudinaryRemoveImage(post.image.publicId);
    //delete comments belong to this user
    await Comment.deleteMany({ postId: post._id });
    return res
      .status(200)
      .json({ message: "post has been deleted success", postId: post._id });
  } else {
    return res.status(403).json({ message: "access denied ,forbidden" });
  }
};

/** =============================
 * @description update post
 * @router      /api/posts/id
 * @method      put
 * @access      private (only owner of the post)
 *==============================**/
const updatePostController = async (req, res) => {
  try {
    // validation data
    const { error } = updatePostValidate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // check if post is exist
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }
    // check if the post belong to that user
    if (req.user.id !== post.user.toString()) {
      return res.status(403).json({ message: "access denied ,forbidden" });
    }
    //update post
    const updatePost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          title: req.body.title,
          description: req.body.description,
          category: req.body.category,
        },
      },
      { returnDocument: "after" },
    )
      .populate("user", "-password")
      .populate("comments");
    //send response to client
    return res.status(200).json(updatePost);
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong!" });
  }
};

/** =============================
 * @description update post image
 * @router      /api/posts/upload/id
 * @method      put
 * @access      private (only owner of the post)
 *==============================**/
const updatePostImageController = async (req, res) => {
  try {
    // validation data

    if (!req.file) {
      return res.status(400).json({ message: "image not provided" });
    }
    // check if post is exist
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }
    // check if the post belong to that user
    if (req.user.id !== post.user.toString()) {
      return res.status(403).json({ message: "access denied ,forbidden" });
    }
    //delete old image post
    await cloudinaryRemoveImage(post.image.publicId);
    // upload new image
    const imagePath = path.join(
      import.meta.dirname,
      `../images/${req.file.filename}`,
    );
    const result = await cloudinaryUploadImage(imagePath);
    //update image in db
    const updatePost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          image: {
            url: result.secure_url,
            publicId: result.public_id,
          },
        },
      },
      { returnDocument: "after" },
    ).populate("user", "-password");
    //send response to client
    return res.status(200).json(updatePost);
    //remove image from server
    fs.unlinkSync(imagePath);
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong!" });
  }
};

/** =============================
 * @description like post
 * @router       /api/posts/id
 * @method      put
 * @access      private (only logged user)
 *==============================**/
const toggleLikeController = async (req, res) => {
  let post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "post not found" });
  }

  const isAlreadyLiked = await post.likes.find(
    (user) => user.toString() === req.user.id,
  );

  if (isAlreadyLiked) {
    post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $pull: {
          likes: req.user.id,
        },
      },
      { returnDocument: "after" },
    ).populate("user", "-password"); // <-- Added populate here
  } else {
    post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          likes: req.user.id,
        },
      },
      { returnDocument: "after" },
    ).populate("user", "-password"); // <-- Added populate here
  }

  return res.status(200).json(post);
};

// export
export {
  createPostController,
  getAllPostController,
  getSinglePostController,
  getCountPostController,
  deletePostController,
  updatePostController,
  updatePostImageController,
  toggleLikeController,
};
