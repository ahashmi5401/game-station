import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongoose";
import Product from "@/lib/models/Product";

export async function GET() {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    await connectDB();

    const [totalProducts, lowStockCount, featuredCount] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ stock: { $lt: 5 } }),
      Product.countDocuments({ featured: true }),
    ]);

    return NextResponse.json({
      totalProducts,
      lowStockCount,
      featuredCount,
      totalOrders: 0, // Placeholder
    });
  } catch (error) {
    console.error("[ADMIN_STATS_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch dashboard stats" }, { status: 500 });
  }
}
