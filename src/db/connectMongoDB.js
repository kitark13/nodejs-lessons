import mongoose from "mongoose";
import { Student } from "../models/students.js";

export const connectMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB");

    await Student.syncIndexes();
    console.log("Synced db indexes");
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};
