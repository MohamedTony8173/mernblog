import mongoose from "mongoose";
import Joi from "joi";

const VerificationTokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    token: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

// verification model

const VerificationToken = mongoose.model(
  "VerificationToken",
  VerificationTokenSchema,
);

export { VerificationToken };
