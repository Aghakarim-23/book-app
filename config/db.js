import dotenv from "dotenv"
import mongoose from "mongoose";
dotenv.config()

export const PORT = process.env.PORT

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected Successfully");
  } catch (error) {
    console.error(error);
    console.log(`Connection error: ${error}`);
    process.exit(1);
  }
};




