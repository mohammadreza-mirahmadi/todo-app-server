import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("DB Connection Error:\n", err);
    throw err; // Rethrow the error to be handled in server.js
  }
};

export default connectDB;
