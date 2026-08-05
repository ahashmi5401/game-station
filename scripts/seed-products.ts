/**
 * Seed script — seeds existing hardcoded products from src/lib/data/products.ts into MongoDB.
 *
 * Usage: npx tsx scripts/seed-products.ts
 */

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { products as initialProducts } from "../src/lib/data/products";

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

async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI as string);
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db!;
    const productsCollection = db.collection("products");

    let count = 0;
    for (const p of initialProducts) {
      const formattedImages = p.images.map((url) => ({
        url,
        publicId: null,
      }));

      const productDoc = {
        name: p.name,
        slug: p.slug,
        category: p.category,
        platform: p.platform,
        price: p.price,
        originalPrice: p.originalPrice || null,
        condition: p.condition,
        conditions: p.variants?.conditions || [p.condition],
        variants: {
          editions: p.variants?.editions || null,
          colors: p.variants?.colors || null,
        },
        images: formattedImages,
        description: p.description,
        specs: p.specs || [],
        stock: 10,
        featured: p.featured ?? false,
        badge: p.badge || null,
        rating: p.rating || 5.0,
        reviewCount: p.reviewCount || 10,
        updatedAt: new Date(),
      };

      await productsCollection.updateOne(
        { slug: p.slug },
        {
          $set: productDoc,
          $setOnInsert: { createdAt: new Date() },
        },
        { upsert: true }
      );
      count++;
    }

    console.log(`✅ Successfully seeded ${count} products into MongoDB!`);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("✅ Disconnected from MongoDB");
  }
}

seedProducts();
