import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongoose";
import Wishlist from "@/lib/models/Wishlist";
import Product from "@/lib/models/Product";
import mongoose from "mongoose";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const rawItems = await Wishlist.find({ userId: session.user.id })
      .sort({ createdAt: -1 });

    console.log("[WISHLIST_DEBUG] Raw items count:", rawItems.length);
    console.log("[WISHLIST_DEBUG] Raw items:", JSON.stringify(rawItems.map((i: any) => ({
      _id: i._id,
      userId: i.userId,
      productId: i.productId,
      createdAt: i.createdAt
    })), null, 2));

    const items = await Wishlist.find({ userId: session.user.id })
      .populate('productId')
      .sort({ createdAt: -1 });

    console.log("[WISHLIST_DEBUG] Populated items count:", items.length);

    // Filter out orphaned entries (where productId is null/undefined - product was deleted or missing)
    const validItems = items.filter((item: any) => item.productId !== null && item.productId !== undefined);

    console.log("[WISHLIST_DEBUG] Valid items count:", validItems.length);

    // Cleanup: Delete orphaned entries from DB (null or undefined productId)
    const orphanedIds = items
      .filter((item: any) => item.productId === null || item.productId === undefined)
      .map((item: any) => item._id);
    if (orphanedIds.length > 0) {
      console.log("[WISHLIST_DEBUG] Deleting orphaned entries:", orphanedIds);
      await Wishlist.deleteMany({ _id: { $in: orphanedIds } });
    }

    return NextResponse.json({ wishlist: validItems });
  } catch (error) {
    console.error("[WISHLIST_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch wishlist" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { productId, notifyOnRestock } = body;

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    await connectDB();

    // Convert string ID to ObjectId if needed
    let productObjectId: mongoose.Types.ObjectId;
    if (typeof productId === 'string') {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return NextResponse.json({ error: "Invalid Product ID" }, { status: 400 });
      }
      productObjectId = new mongoose.Types.ObjectId(productId);
    } else {
      productObjectId = productId;
    }

    // Try to find/update with ObjectId first (new schema)
    let item = await Wishlist.findOneAndUpdate(
      { userId: session.user.id, productId: productObjectId },
      {
        $set: {
          notifyOnRestock: notifyOnRestock !== undefined ? Boolean(notifyOnRestock) : true,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    
    // If upsert created a new document with ObjectId but DB has strings, try with string
    if (!item) {
      item = await Wishlist.findOneAndUpdate(
        { userId: session.user.id, productId: productId as any },
        {
          $set: {
            notifyOnRestock: notifyOnRestock !== undefined ? Boolean(notifyOnRestock) : true,
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    return NextResponse.json({ message: "Added to wishlist", item }, { status: 200 });
  } catch (error) {
    console.error("[WISHLIST_POST_ERROR]", error);
    return NextResponse.json({ error: "Failed to update wishlist" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    let productId = searchParams.get("productId");

    if (!productId) {
      try {
        const body = await req.json();
        productId = body.productId;
      } catch {
        // body might be empty if sent as query param
      }
    }

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    await connectDB();

    // Convert string ID to ObjectId if needed
    let productObjectId: mongoose.Types.ObjectId;
    if (typeof productId === 'string') {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return NextResponse.json({ error: "Invalid Product ID" }, { status: 400 });
      }
      productObjectId = new mongoose.Types.ObjectId(productId);
    } else {
      productObjectId = productId;
    }

    // Try to delete with ObjectId first (new schema)
    let deleted = await Wishlist.deleteOne({ userId: session.user.id, productId: productObjectId });
    
    // If no documents deleted, try with string (old schema for backward compatibility)
    if (deleted.deletedCount === 0) {
      deleted = await Wishlist.deleteOne({ userId: session.user.id, productId: productId as any });
    }

    return NextResponse.json({ message: "Removed from wishlist" }, { status: 200 });
  } catch (error) {
    console.error("[WISHLIST_DELETE_ERROR]", error);
    return NextResponse.json({ error: "Failed to delete from wishlist" }, { status: 500 });
  }
}
