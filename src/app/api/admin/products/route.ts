import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongoose";
import Product from "@/lib/models/Product";

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start
    .replace(/-+$/, ""); // Trim - from end
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    await connectDB();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";

    const query: Record<string, unknown> = {};
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (category && category !== "All") {
      query.category = category;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ products });
  } catch (error) {
    console.error("[ADMIN_PRODUCTS_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();

    const {
      name,
      slug: customSlug,
      category,
      platform,
      price,
      originalPrice,
      condition,
      conditions,
      conditionPricing,
      variants,
      images,
      description,
      specs,
      stock,
      featured,
      badge,
    } = body;

    if (!name || !category || !platform || price === undefined || !condition || !description) {
      return NextResponse.json(
        { error: "Required fields missing (name, category, platform, price, condition, description)" },
        { status: 400 }
      );
    }

    let slug = customSlug ? slugify(customSlug) : slugify(name);
    let existing = await Product.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const product = await Product.create({
      name: name.trim(),
      slug,
      category,
      platform,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      condition,
      conditions: conditions || [condition],
      conditionPricing: conditionPricing || [],
      variants: variants || {},
      images: images || [],
      description,
      specs: specs || [],
      stock: stock !== undefined ? Number(stock) : 10,
      featured: Boolean(featured),
      badge: badge || null,
    });

    return NextResponse.json({ message: "Product created successfully", product }, { status: 201 });
  } catch (error) {
    console.error("[ADMIN_PRODUCTS_POST_ERROR]", error);
    const message = error instanceof Error ? error.message : "Failed to create product";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
