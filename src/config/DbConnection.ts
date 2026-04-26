import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  const url = process.env.MONGO_URL;

  if (!url) {
    throw new Error("MONGO_URL is not defined in environment variables");
  }

  try {
    const data = await mongoose.connect(url);
    console.log(`MongoDB connected: ${data.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;