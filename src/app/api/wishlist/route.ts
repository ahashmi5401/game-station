import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongoose";
import Wishlist from "@/lib/models/Wishlist";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const items = await Wishlist.find({ userId: session.user.id })
      .sort({ createdAt: -1 });

    return NextResponse.json({ wishlist: items });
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

    const item = await Wishlist.findOneAndUpdate(
      { userId: session.user.id, productId },
      {
        $set: {
          notifyOnRestock: notifyOnRestock !== undefined ? Boolean(notifyOnRestock) : true,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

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

    await Wishlist.deleteOne({ userId: session.user.id, productId });

    return NextResponse.json({ message: "Removed from wishlist" }, { status: 200 });
  } catch (error) {
    console.error("[WISHLIST_DELETE_ERROR]", error);
    return NextResponse.json({ error: "Failed to delete from wishlist" }, { status: 500 });
  }
}
