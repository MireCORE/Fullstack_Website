import mongoose from "mongoose";

let connectionPromise;

const getMongoUri = () => {
  const isDevelopment = process.env.NODE_ENV !== "production";
  const variableName = isDevelopment ? "MONGO_URI_DEV" : "MONGO_URI_PRO";
  const mongoUri = process.env[variableName];

  if (!mongoUri) {
    throw new Error(`${variableName} is missing from the root .env or deployment environment.`);
  }

  return mongoUri;
};

const connectDB = async () => {
  mongoose.set("strictQuery", true);

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    const timeout = Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS || 15000);
    connectionPromise = mongoose
      .connect(getMongoUri(), { serverSelectionTimeoutMS: timeout })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
  return mongoose.connection;
};

mongoose.connection.on("disconnected", () => {
  connectionPromise = null;
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB connection error:", error.message);
});

export default connectDB;
