import mongoose from "mongoose";

const MONGODB_URI =process.env.MONGODB_URI;

const connectDB = async () => {
  const { readyState } = mongoose.connection;

  if (readyState === 1) {
    return mongoose.connection;
  }

  if (readyState === 2 && globalThis._mongoPromise) {
    return await globalThis._mongoPromise;
  }

  if (readyState === 3) {
    await mongoose.disconnect();
  }

  globalThis._mongoPromise = mongoose
    .connect(MONGODB_URI)
    .then((conn) => {
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    })
    .catch((error) => {
      globalThis._mongoPromise = null;
      throw error;
    });

  return await globalThis._mongoPromise;
};

export default connectDB;