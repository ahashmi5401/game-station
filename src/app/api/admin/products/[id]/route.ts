import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongoose";
import Product from "@/lib/models/Product";
import cloudinary from "@/lib/cloudinary";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    await connectDB();

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("[ADMIN_PRODUCT_GET_ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    await connectDB();
    const body = await req.json();

    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Check for removed Cloudinary images and destroy them
    const oldImages = existingProduct.images || [];
    const newImages = body.images || [];
    const newPublicIds = new Set(newImages.map((img: { publicId?: string }) => img.publicId).filter(Boolean));

    for (const oldImg of oldImages) {
      if (oldImg.publicId && !newPublicIds.has(oldImg.publicId)) {
        try {
          await cloudinary.uploader.destroy(oldImg.publicId);
          console.log(`[CLOUDINARY_CLEANUP] Deleted publicId ${oldImg.publicId}`);
        } catch (err) {
          console.error(`[CLOUDINARY_CLEANUP_ERROR] Failed for ${oldImg.publicId}`, err);
        }
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        $set: {
          name: body.name,
          slug: body.slug,
          category: body.category,
          platform: body.platform,
          price: Number(body.price),
          originalPrice: body.originalPrice ? Number(body.originalPrice) : undefined,
          condition: body.condition,
          conditions: body.conditions || [body.condition],
          variants: body.variants || {},
          images: body.images || [],
          description: body.description,
          specs: body.specs || [],
          stock: Number(body.stock),
          featured: Boolean(body.featured),
          badge: body.badge || null,
        },
      },
      { new: true, runValidators: true }
    );

    return NextResponse.json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("[ADMIN_PRODUCT_PUT_ERROR]", error);
    const message = error instanceof Error ? error.message : "Failed to update product";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    await connectDB();
    const body = await req.json();

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true }
    );

    if (!updatedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product updated", product: updatedProduct });
  } catch (error) {
    console.error("[ADMIN_PRODUCT_PATCH_ERROR]", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    await connectDB();

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Clean up associated Cloudinary images
    if (product.images && product.images.length > 0) {
      for (const img of product.images) {
        if (img.publicId) {
          try {
            await cloudinary.uploader.destroy(img.publicId);
            console.log(`[CLOUDINARY_DELETE] Destroyed image ${img.publicId}`);
          } catch (err) {
            console.error(`[CLOUDINARY_DELETE_ERROR] Failed for ${img.publicId}`, err);
          }
        }
      }
    }

    await Product.findByIdAndDelete(id);

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("[ADMIN_PRODUCT_DELETE_ERROR]", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
