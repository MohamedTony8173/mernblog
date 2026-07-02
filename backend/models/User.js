import mongoose from "mongoose";
import Joi from "joi";
import joi_complexity from "joi-password-complexity";
import jwt from "jsonwebtoken";

// user schema
const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 225,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
      minlength: 8,
    },
    profilePhoto: {
      type: Object,
      default: {
        url: "https://images.pexels.com/photos/30975982/pexels-photo-30975982.jpeg",
        publicId: null,
      },
    },
    bio: {
      type: String,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    isAccountVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// populate post with user
UserSchema.virtual("posts", {
  ref: "Post",
  foreignField: "user",
  localField: "_id",
});
// generate token
UserSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { id: this._id, isAdmin: this.isAdmin },
    process.env.JWT_SECRET,
    { expiresIn: "30d" },
  );
};

// user model
const User = mongoose.model("User", UserSchema);

// validation function
const validationUserRegister = (obj) => {
  const schema = Joi.object({
    username: Joi.string().trim().min(5).max(100).required(),
    email: Joi.string().trim().min(5).max(225).email().required(),
    password: joi_complexity().required(),
  });
  return schema.validate(obj);
};

const validationUserLogin = (obj) => {
  const schema = Joi.object({
    email: Joi.string().trim().min(5).max(225).email().required(),
    password: Joi.string().min(8).trim().required(),
  });
  return schema.validate(obj);
};

const validationUserUpdate = (obj) => {
  const schema = Joi.object({
    username: Joi.string().trim().min(5).max(100),
    email: Joi.string().trim().min(5).max(225).email(),
    password: joi_complexity().required(),

    bio: Joi.string(),
  });
  return schema.validate(obj);
};

const validationUserEmail = (obj) => {
  const schema = Joi.object({
    email: Joi.string().trim().min(5).max(225).email().required(),
  });
  return schema.validate(obj);
};

const validationUserPassword = (obj) => {
  const schema = Joi.object({
    password: joi_complexity().required(),
  });
  return schema.validate(obj);
};

export {
  User,
  validationUserRegister,
  validationUserLogin,
  validationUserUpdate,
  validationUserPassword,
  validationUserEmail,
};
