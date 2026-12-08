import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import { configureCloudinary } from "./config/cloudinary.js";
import mongoose from "mongoose";

const PORT = Number(process.env.PORT || 5000);
let server;

const startServer = async () => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be set and contain at least 32 characters.");
  }

  await connectDB();
  configureCloudinary();

  server = app.listen(PORT, "0.0.0.0", () => {
    const baseUrl = process.env.API_BASE_URL || process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`;
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: ${baseUrl}/health`);
    if (process.env.NODE_ENV !== 'production' || process.env.ENABLE_API_DOCS === 'true') {
      console.log(`Swagger docs: ${baseUrl}/docs`);
    }
  });
};

const shutdown = (signal) => {
  console.log(`${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  } else {
    mongoose.disconnect().finally(() => process.exit(0));
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
