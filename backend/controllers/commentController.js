import {
  Comment,
  validateCreateComment,
  validateUpdateComment,
} from "../models/Comment.js";
import { User } from "../models/User.js";

/** =============================
 * @description create new comment
 * @router      /api/comments/create
 * @method      POST
 * @access      private (only logged in user)
 *==============================**/
const createComment = async (req, res) => {
  try {
    //validate data
    const { error } = validateCreateComment(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // get username
    const username = await User.findById(req.user.id);
    // create comment
    const comment = await Comment.create({
      postId: req.body.postId,
      text: req.body.text,
      user: req.user.id,
      username: username.username,
    });
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: "something goes wrong" });
  }
};

/** =============================
 * @description get all comments
 * @router      /api/comments/all
 * @method      POST
 * @access      private (only admin)
 *==============================**/
const getAllComment = async (req, res) => {
  try {
    const comments = await Comment.find()
      .sort({ createdAt: -1 })
      .populate("user", ["-password"]);
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: "something goes wrong" });
  }
};

/** =============================
 * @description delete comment
 * @router      /api/comments/id
 * @method      delete
 * @access      private (only admin or owner)
 *==============================**/
const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    res.status(404).json({ message: "Comment not found" });
  }
  if (req.user.id === comment.user.toString() || req.user.isAdmin) {
    await Comment.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "comments has deleted" });
  } else {
    res
      .status(403)
      .json({ message: "You don't has permission to access , forbidden" });
  }
};
/** =============================
 * @description update comment
 * @router      /api/comments/update/id
 * @method      PUT
 * @access      private (only owner user)
 *==============================**/
const updateComment = async (req, res) => {
  try {
    //validate data
    const { error } = validateUpdateComment(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // get comment
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    // check if user is not owner the comment
    if (req.user.id !== comment.user.toString()) {
      return res
        .status(403)
        .json({ message: "You don't has permission to access , forbidden" });
    }
    // update comment
    const commentUpdate = await Comment.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          text: req.body.text,
        },
      },
      { returnDocument: "after" },
    );
    return res.status(200).json(commentUpdate);
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong" });
  }
};

export { createComment, getAllComment, deleteComment, updateComment };
