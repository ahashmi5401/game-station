/**
 * Migration Script: Convert Wishlist productId from String to ObjectId
 * 
 * This script migrates existing wishlist entries where productId is stored as a string
 * to use ObjectId with ref to Product, enabling .populate() to work correctly.
 * 
 * Run with: npx tsx scripts/migrate-wishlist-ids.ts
 */

import mongoose from "mongoose";
import { connectDB } from "../src/lib/mongoose";
import Wishlist from "../src/lib/models/Wishlist";
import Product from "../src/lib/models/Product";

async function migrateWishlistIds() {
  try {
    console.log("🔄 Starting wishlist productId migration...");
    
    await connectDB();
    
    // Find all wishlist entries
    const allWishlists = await Wishlist.find({});
    console.log(`📊 Found ${allWishlists.length} total wishlist entries`);
    
    let migratedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;
    
    for (const item of allWishlists) {
      const currentProductId = item.productId as any;
      
      // Skip if already an ObjectId
      if (currentProductId instanceof mongoose.Types.ObjectId) {
        skippedCount++;
        continue;
      }
      
      // Skip if not a valid string
      if (typeof currentProductId !== 'string') {
        console.log(`⚠️  Skipping item ${item._id}: productId is not a string or ObjectId`);
        skippedCount++;
        continue;
      }
      
      // Try to convert to ObjectId
      if (!mongoose.Types.ObjectId.isValid(currentProductId)) {
        console.log(`⚠️  Skipping item ${item._id}: invalid productId format "${currentProductId}"`);
        skippedCount++;
        continue;
      }
      
      // Check if the product actually exists
      const productExists = await Product.findById(currentProductId);
      if (!productExists) {
        console.log(`⚠️  Skipping item ${item._id}: product "${currentProductId}" does not exist in DB`);
        skippedCount++;
        continue;
      }
      
      // Convert to ObjectId and update
      const newObjectId = new mongoose.Types.ObjectId(currentProductId);
      await Wishlist.updateOne(
        { _id: item._id },
        { $set: { productId: newObjectId } }
      );
      
      console.log(`✅ Migrated item ${item._id}: "${currentProductId}" → ObjectId`);
      migratedCount++;
    }
    
    console.log("\n" + "=".repeat(50));
    console.log("📋 Migration Summary:");
    console.log("=".repeat(50));
    console.log(`✅ Successfully migrated: ${migratedCount}`);
    console.log(`⏭️  Skipped (already ObjectId): ${skippedCount}`);
    console.log(`❌ Errors: ${errorCount}`);
    console.log("=".repeat(50));
    
    if (migratedCount > 0) {
      console.log("\n🎉 Migration completed successfully!");
    } else {
      console.log("\nℹ️  No items needed migration.");
    }
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

migrateWishlistIds();
