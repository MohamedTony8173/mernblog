import mongoose from "mongoose";
import Joi from "joi";

// comment schema
const CommentSchema = new mongoose.Schema(
  {
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

// comment model
const Comment = mongoose.model("Comment", CommentSchema);

// validate create comment
function validateCreateComment(obj) {
  const schema = Joi.object({
    postId: Joi.string().required().label("Post Id"),
    text: Joi.string().required().label("Text"),
  });
  return schema.validate(obj);
}

// validate update comment
function validateUpdateComment(obj) {
  const schema = Joi.object({
    text: Joi.string().required(),
  });
  return schema.validate(obj);
}

export { Comment, validateCreateComment, validateUpdateComment };
