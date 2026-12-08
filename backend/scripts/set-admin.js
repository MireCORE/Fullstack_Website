import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  console.error("Usage: npm run set-admin -- user@example.com");
  process.exit(1);
}

try {
  await connectDB();

  const user = await User.findOneAndUpdate(
    { email },
    { $set: { role: "admin" } },
    { new: true, runValidators: true },
  );

  if (!user) {
    console.error(`No user found with email: ${email}`);
    process.exitCode = 1;
  } else {
    console.log(`${user.email} is now an admin.`);
  }
} catch (error) {
  console.error("Could not promote user:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => {});
}
