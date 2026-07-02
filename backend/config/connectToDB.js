import mongoose from "mongoose";

const connectionDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connection db successful");
  } catch (error) {
    console.log(" failed to connection", error);
  }
};

export default connectionDb;
