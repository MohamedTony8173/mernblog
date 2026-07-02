import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";

const sendEmail = async (userEmail, subject, htmlTemplate) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.APP_EMAIL_ADDRESS,
        pass: process.env.APP_EMAIL_PASSWORD,
      },
    });
    const mailOption = {
      from: "mahmedtuny12@gmail.com",
      to: userEmail,
      subject: subject,
      html: htmlTemplate,
    };
    const info = await transporter.sendMail(mailOption);
    console.log("email send" + info.response);
  } catch (error) {
    console.log(error);
    throw new Error("Internal server email error");
  }
};

export default sendEmail;
