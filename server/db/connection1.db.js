
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const MONGODB_URL = process.env.MONGODB_URL;

    console.log("MongoDB URL exists:", !!MONGODB_URL);
    console.log(
      "Valid URL format:",
      MONGODB_URL?.startsWith("mongodb+srv://") ||
      MONGODB_URL?.startsWith("mongodb://")
    );

    const instance = await mongoose.connect(MONGODB_URL);

    console.log(`MongoDB Connected: ${instance.connection.host}`);
    console.log(`Database Name: ${instance.connection.name}`);

  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    throw error;
  }
};
