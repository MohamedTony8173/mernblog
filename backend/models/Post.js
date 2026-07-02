import mongoose from "mongoose";
import Joi from "joi";

// post schema

const PostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      minlength: 2,
      maxlength: 200,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      minlength: 10,
      required: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      required: true,
    },
    image: {
      type: Object,
      default: {
        url: "",
        publicId: null,
      },
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

//  virtual comments
PostSchema.virtual("comments", {
  ref: "Comment",
  foreignField: "postId",
  localField: "_id",
});

// post model
const Post = mongoose.model("Post", PostSchema);

// validate create post
function createPostValidate(obj) {
  const schema = Joi.object({
    title: Joi.string().trim().required().max(200).min(2),
    description: Joi.string().trim().required().min(10),
    category: Joi.string().trim().required(),
  });

  return schema.validate(obj);
}
// validate update post
function updatePostValidate(obj) {
  const schema = Joi.object({
    title: Joi.string().trim().max(200).min(2),
    description: Joi.string().trim().min(10),
    category: Joi.string().trim(),
  });

  return schema.validate(obj);
}

export { Post, updatePostValidate, createPostValidate };
