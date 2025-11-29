import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();

const run = async () => {
  try {
    await connectDB();

    // delete existing admin if needed
    await User.deleteOne({ email: "admin@gmail.com" });

    const admin = new User({
      name: "Admin",
      email: "admin@gmail.com",
      password: "admin123",
      role: "admin"
    });

    await admin.save();   // <-- DO NOT PASS ANY ARGUMENT HERE

    console.log("Admin created successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
