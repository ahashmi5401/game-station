/**
 * Seed script — creates a demo admin user in MongoDB.
 *
 * Usage:  npx tsx scripts/seed-admin.ts
 *
 * Credentials:
 *   email:    admin@gamestation.com
 *   password: GameStation@Admin2026
 */

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Read .env.local manually
const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
      const [key, ...valParts] = trimmed.split("=");
      process.env[key.trim()] = valParts.join("=").trim();
    }
  });
}

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI not set in environment");
  process.exit(1);
}

const ADMIN_EMAIL = "admin@gamestation.com";
const ADMIN_PASSWORD = "GameStation@Admin2026";
const ADMIN_NAME = "Admin";

async function seedAdmin() {
  try {
    await mongoose.connect(MONGODB_URI as string);
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db!;
    const usersCollection = db.collection("users");

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    const result = await usersCollection.updateOne(
      { email: ADMIN_EMAIL },
      {
        $set: {
          name: ADMIN_NAME,
          email: ADMIN_EMAIL,
          password: hashedPassword,
          role: "admin",
          emailVerified: new Date(),
          verificationToken: null,
          verificationTokenExpires: null,
          lastVerificationSentAt: null,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      console.log("✅ Admin user CREATED:");
    } else {
      console.log("✅ Admin user UPDATED:");
    }

    console.log(`   Email:    ${ADMIN_EMAIL}`);
    console.log(`   Password: ${ADMIN_PASSWORD}`);
    console.log(`   Role:     admin`);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("✅ Disconnected from MongoDB");
  }
}

seedAdmin();
