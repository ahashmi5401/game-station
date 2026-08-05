import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongoose";
import Product from "@/lib/models/Product";
import { products as fallbackProducts } from "@/lib/data/products";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    await connectDB();

    let product = null;

    if (mongoose.Types.ObjectId.isValid(slug)) {
      product = await Product.findById(slug);
    }

    if (!product) {
      product = await Product.findOne({ slug: slug.toLowerCase() });
    }

    if (!product) {
      // Fallback search in static fallback list if DB product not found
      const staticItem = fallbackProducts.find((p) => p.slug === slug || p.id === slug);
      if (staticItem) {
        return NextResponse.json({ product: staticItem });
      }
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("[PUBLIC_PRODUCT_SLUG_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}
