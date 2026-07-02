import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectionDb from "./config/connectToDB.js";
import authRouter from "./routes/authRouter.js";
import userRouter from "./routes/userRouter.js";
import postRouter from "./routes/postRouter.js";
import commentRouter from "./routes/commentRouter.js";
import categoryRouter from "./routes/categoryRouter.js";
import passwordRouter from "./routes/passwordRouter.js";
import { errorHandler, notFound } from "./middleware/error.js";
import cors from "cors";
import bodyParser from "body-parser";
import { xss } from "express-xss-sanitizer";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import hpp from "hpp";
// connection db mongodb
connectionDb();
// init app
const app = express();

// middleware
app.use(express.json());
app.use(helmet());
// prevent params pollution
app.use(hpp());
app.use(bodyParser.json({ limit: "1kb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "1kb" }));
app.use(xss());
// rate limiting
app.use(
  rateLimit({
    windowMs: 10 * 60 * 1000, //10 minute
    max: 200,
  }),
);
// cors policy
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend's URL, not the backend's
    credentials: true, // only needed if you're sending cookies/auth headers
  }),
);
// sign router
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/posts", postRouter);
app.use("/api/comments", commentRouter);
app.use("/api/category", categoryRouter);
app.use("/api/password", passwordRouter);
app.post("/test", (req, res) => {
  console.log(req.body);
  res.json(req.body);
});

// Error handler
app.use(notFound);
app.use(errorHandler);
// running server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
