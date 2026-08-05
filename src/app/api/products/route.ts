import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Product from "@/lib/models/Product";
import { products as fallbackProducts } from "@/lib/data/products";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || "";
    const platform = searchParams.get("platform") || "";
    const featured = searchParams.get("featured");
    const search = searchParams.get("search") || "";
    const sort = searchParams.get("sort") || "featured";

    const query: Record<string, unknown> = {};

    if (category && category !== "All") {
      query.category = category;
    }

    if (platform && platform !== "All") {
      query.platform = platform;
    }

    if (featured === "true") {
      query.featured = true;
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    let sortOptions: Record<string, 1 | -1> = { createdAt: -1 };

    switch (sort) {
      case "price-asc":
        sortOptions = { price: 1 };
        break;
      case "price-desc":
        sortOptions = { price: -1 };
        break;
      case "rating":
        sortOptions = { rating: -1 };
        break;
      case "featured":
        sortOptions = { featured: -1, createdAt: -1 };
        break;
      default:
        sortOptions = { createdAt: -1 };
    }

    let products = await Product.find(query).sort(sortOptions);

    // Fallback if DB is empty for initial startup
    if (products.length === 0 && Object.keys(query).length === 0) {
      return NextResponse.json({ products: fallbackProducts });
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error("[PUBLIC_PRODUCTS_GET_ERROR]", error);
    return NextResponse.json({ products: fallbackProducts }, { status: 200 });
  }
}
