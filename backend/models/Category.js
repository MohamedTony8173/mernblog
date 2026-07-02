import mongoose from "mongoose";
import Joi from "joi";

// Category schema
const CategorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

// category model
const Category = mongoose.model("Category", CategorySchema);

// validate create category
function validateCreateCategory(obj) {
  const schema = Joi.object({
    title: Joi.string().trim().required().label("Title"),
  });
  return schema.validate(obj);
}

// validate update category
function validateUpdateCategory(obj) {
  const schema = Joi.object({
    title: Joi.string().trim().required().label("Title"),
  });
  return schema.validate(obj);
}

export { Category, validateCreateCategory, validateUpdateCategory };
