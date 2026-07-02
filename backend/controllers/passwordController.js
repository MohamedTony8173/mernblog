import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import {
  User,
  validationUserEmail,
  validationUserPassword,
} from "../models/User.js";
import crypto from "crypto";
import { VerificationToken } from "../models/VerificationToken.js";
import sendEmail from "../utils/sendEmail.js";

/** =============================
 * @description send reset password link
 * @router      /api/password/reset-password-link
 * @method      POST
 * @access      public
 *==============================**/
const sendResetPasswordLink = async (req, res) => {
  //validation
  const { error } = validationUserEmail(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  // get user from db by email
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ message: "user email not exist!" });
  // create verification token
  let verificationToken = await VerificationToken.findOne({
    userId: user._id,
  });
  if (!verificationToken) {
    verificationToken = new VerificationToken({
      userId: user._id,
      token: crypto.randomBytes(32).toString("hex"),
    });
    await verificationToken.save();
  }
  //create link
  const link = `${process.env.CLIENT_DOMAIN}/reset-password/${user._id}/${verificationToken.token}`;
  // create html template
  const htmlTemplate = `<a href="${link}">Click here to reset your password</a>`;
  // sending email
  await sendEmail(user.email, "Reset Password", htmlTemplate);
  // response to client
  return res
    .status(200)
    .json({ message: "please check your email to reset password" });
};

/** =============================
 * @description get reset password link
 * @router      /api/password/reset-password/:userId/:token
 * @method      get
 * @access      public
 *==============================**/
const getResetPasswordController = async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) return res.status(400).json({ message: "invalid link" });

  const verificationToken = await VerificationToken.findOne({
    userId: user._id,
    token: req.params.token,
  });
  if (!verificationToken)
    return res.status(400).json({ message: "invalid link" });

  return res.status(200).json({ message: "valid url" });
};

/** =============================
 * @description reset password link
 * @router      /api/password/reset-password/:userId/:token
 * @method      post
 * @access      public
 *==============================**/
const resetPasswordController = async (req, res) => {
  //validation
  const { error } = validationUserPassword(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  // get user from db by email
  const user = await User.findById(req.params.userId);
  if (!user) return res.status(400).json({ message: "invalid link!" });

  const verificationToken = await VerificationToken.findOne({
    userId: user._id,
    token: req.params.token,
  });
  if (!verificationToken)
    return res.status(400).json({ message: "invalid link" });

  if (!user.isAccountVerified) {
    user.isAccountVerified = true;
  }
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(req.body.password, salt);
  user.password = hashPassword;
  await user.save();
  await verificationToken.deleteOne();
  return res
    .status(200)
    .json({ message: "password reset success , login now" });
};

export {
  sendResetPasswordLink,
  getResetPasswordController,
  resetPasswordController,
};
