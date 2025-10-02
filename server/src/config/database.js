import mongoose from "mongoose";

export async function connectToDatabase(mongoUri) {
  // Skip database connection if SKIP_DB is set
  if (process.env.SKIP_DB === "true") {
    console.log("⚠️  Skipping database connection (SKIP_DB=true)");
    return null;
  }

  const uri =
    mongoUri ||
    process.env.MONGODB_URI ||
    "mongodb://localhost:27017/portfolio";
  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${mongoose.connection.host}`);
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    if (process.env.NODE_ENV === "development") {
      console.log("Starting server without database connection...");
      return null;
    }
    throw error;
  }
}

export default connectToDatabase;
