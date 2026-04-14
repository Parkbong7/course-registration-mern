// scripts/seedAdmin.js
// Run this ONCE to create the admin user in the database.
// Usage: node scripts/seedAdmin.js

const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

// We require the User model from the parent directory
const User = require("../models/User");

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    // Check if admin already exists
    const existing = await User.findOne({ email: "admin@example.com" });
    if (existing) {
      console.log("✅ Admin user already exists. Email: admin@example.com");
      process.exit(0);
    }

    // Create admin user — password is hashed by the User model's pre-save hook
    await User.create({
      name: "Admin",
      email: "admin@example.com",
      password: "admin123",
      role: "ADMIN",
    });

    console.log("✅ Admin user created!");
    console.log("   Email:    admin@example.com");
    console.log("   Password: admin123");
    console.log("   ⚠️  Change this password in production!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
}

seedAdmin();
