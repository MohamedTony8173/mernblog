import bcrypt from "bcryptjs";
import {
  User,
  validationUserRegister,
  validationUserLogin,
} from "../models/User.js";
import crypto from "crypto";
import { VerificationToken } from "../models/VerificationToken.js";
import sendEmail from "../utils/sendEmail.js";

/** =============================
 * @description register new user
 * @router      /api/auth/register
 * @method      POST
 * @access      public
 *==============================**/
const registerUserController = async (req, res) => {
  try {
    // validation
    const { error } = validationUserRegister(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // check if user exit
    let user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).json({ message: "this user is already exist!" });
    }
    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(req.body.password, salt);
    // save user to DB
    user = new User({
      username: req.body.username,
      email: req.body.email,
      password: hashPassword,
    });
    // send response to the client
    await user.save();
    //  create new verification token and send to db
    const verificationToken = new VerificationToken({
      userId: user._id,
      token: crypto.randomBytes(32).toString("hex"),
    });
    await verificationToken.save();
    //make  link
    const link = `${process.env.CLIENT_DOMAIN}/users/${user._id}/verify/${verificationToken.token}`;
    //put link in html template
    const htmlTemplate = `
    <div>
    <p>Click on the link bellow to verify your email </p>
    <a href=${link}>Verify</a>
    </div>
    `;
    // send email to user
    await sendEmail(user.email, "verify your email", htmlTemplate);
    // response to user
    return res.status(201).json({
      message: "we sent to your email ,please verify your email address",
    });
  } catch (error) {
    return res.status(500).json({ message: "something went wrong!" });
  }
};

/** =============================
 * @description login user
 * @router      /api/auth/login
 * @method      POST
 * @access      public
 *==============================**/
const loginUserController = async (req, res) => {
  try {
    // validation
    const { error } = validationUserLogin(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    // check user if exist
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    // check password
    const isPassword = await bcrypt.compare(req.body.password, user.password);
    if (!isPassword) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    //  sending email to verified email if not
    if (!user.isAccountVerified) {
      let verifiedToken = await VerificationToken({
        userId: user._id,
      });

      if (!verifiedToken) {
        verifiedToken = new VerificationToken({
          userId: user._id,
          token: crypto.randomBytes(32).toString("hex"),
        });
        await verifiedToken.save();
      }
      //make  link
      const link = `${process.env.CLIENT_DOMAIN}/users/${user._id}/verify/${verifiedToken.token}`;
      //put link in html template
      const htmlTemplate = `
    <div>
    <p>Click on the link bellow to verify your email </p>
    <a href=${link}>Verify</a>
    </div>
    `;
      // send email to user
      await sendEmail(user.email, "verify your email", htmlTemplate);

      return res.status(400).json({
        message: "we sent to your email ,please verify your email address",
      });
    }
    // generate token
    const token = user.generateAuthToken();
    // send response to client
    return res.status(200).json({
      id: user._id,
      isAdmin: user.isAdmin,
      profilePhoto: user.profilePhoto,
      token,
      username: user.username,
    });
  } catch (error) {
    return res.status(500).json({ message: "something went wrong!" });
  }
};

/** =============================
 * @description verify user account
 * @router      /api/auth/:userId/verify/:token
 * @method      get
 * @access      public
 *==============================**/
const verifyUserAccountController = async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) {
    return res.status(400).json({ message: "invalid link" });
  }
  const verifyToken = await VerificationToken.findOne({
    userId: user._id,
    token: req.params.token,
  });
  if (!verifyToken) {
    return res.status(400).json({ message: "invalid link" });
  }
  user.isAccountVerified = true;
  await user.save();

  await verifyToken.deleteOne();
  return res.status(200).json({ message: "your account verified" });
};

export {
  registerUserController,
  loginUserController,
  verifyUserAccountController,
};
