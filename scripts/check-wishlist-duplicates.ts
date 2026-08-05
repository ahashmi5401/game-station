/**
 * Debug Script: Check Wishlist collection for duplicates
 * 
 * This script queries the Wishlist collection to find duplicate entries
 * and prints the raw documents for inspection.
 * 
 * Run with: npx tsx scripts/check-wishlist-duplicates.ts
 */

import mongoose from "mongoose";
import { connectDB } from "../src/lib/mongoose";
import Wishlist from "../src/lib/models/Wishlist";

async function checkWishlistDuplicates() {
  try {
    console.log("🔍 Checking Wishlist collection for duplicates...\n");
    
    await connectDB();
    
    // Get all wishlist entries
    const allWishlists = await Wishlist.find({}).sort({ createdAt: 1 });
    console.log(`📊 Total documents in Wishlist collection: ${allWishlists.length}\n`);
    
    // Group by (userId, productId) to find duplicates
    const grouped = new Map<string, any[]>();
    
    for (const item of allWishlists) {
      const key = `${item.userId.toString()}-${item.productId.toString()}`;
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key)!.push(item);
    }
    
    // Find duplicates
    let duplicateCount = 0;
    let uniquePairs = 0;
    
    console.log("📋 Grouped by (userId, productId):");
    console.log("=".repeat(80));
    
    for (const [key, items] of grouped.entries()) {
      if (items.length > 1) {
        duplicateCount++;
        console.log(`\n❌ DUPLICATE PAIR: ${key}`);
        console.log(`   Count: ${items.length} entries`);
        items.forEach((item, idx) => {
          console.log(`   [${idx + 1}] _id: ${item._id}, createdAt: ${item.createdAt.toISOString()}`);
        });
      } else {
        uniquePairs++;
      }
    }
    
    console.log("\n" + "=".repeat(80));
    console.log("📊 Summary:");
    console.log("=".repeat(80));
    console.log(`Total documents: ${allWishlists.length}`);
    console.log(`Unique (userId, productId) pairs: ${uniquePairs}`);
    console.log(`Duplicate pairs found: ${duplicateCount}`);
    console.log("=".repeat(80));
    
    if (duplicateCount > 0) {
      console.log("\n⚠️  DUPLICATES FOUND - Cleanup needed!");
    } else {
      console.log("\n✅ No duplicates found.");
    }
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Check failed:", error);
    process.exit(1);
  }
}

checkWishlistDuplicates();
