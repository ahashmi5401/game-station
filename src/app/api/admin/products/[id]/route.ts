import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongoose";
import Product from "@/lib/models/Product";
import Wishlist from "@/lib/models/Wishlist";
import User from "@/lib/models/User";
import cloudinary from "@/lib/cloudinary";
import { sendBackInStockEmail } from "@/lib/email";

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function handleRestockNotifications(
  productId: string,
  oldStock: number,
  newStock: number,
  updatedProduct: any,
  oldConditionPricing: any[] = [],
  newConditionPricing: any[] = []
) {
  try {
    const productObjectId = new mongoose.Types.ObjectId(productId);
    
    // Handle overall stock changes (backward compatibility)
    if (newStock <= 0) {
      await Wishlist.updateMany({ productId: productObjectId }, { $set: { notified: false } });
    } else if (oldStock <= 0 && newStock > 0) {
      if (!User) console.log("User model registered");

      const wishlistEntries = await Wishlist.find({
        productId: productObjectId,
        notifyOnRestock: true,
        notified: false,
      }).populate("userId");

      const notifiedIds: string[] = [];

      for (const entry of wishlistEntries) {
        const user = entry.userId as any;
        if (user && user.email) {
          try {
            // If wishlist entry has a specific condition, use that condition's price
            let price = updatedProduct.price;
            if (entry.condition && updatedProduct.conditionPricing) {
              const conditionPricing = updatedProduct.conditionPricing.find(
                (cp: any) => cp.condition === entry.condition
              );
              if (conditionPricing) {
                price = conditionPricing.price;
              }
            }

            await sendBackInStockEmail({
              email: user.email,
              name: user.name || "Gamer",
              product: {
                name: updatedProduct.name,
                slug: updatedProduct.slug,
                price: price,
                image: updatedProduct.images?.[0]?.url || "",
              },
            });
            notifiedIds.push(entry._id.toString());
          } catch (err) {
            console.error(`[BACK_IN_STOCK_EMAIL_FAILED] for ${user.email}`, err);
          }
        }
      }

      if (notifiedIds.length > 0) {
        await Wishlist.updateMany(
          { _id: { $in: notifiedIds } },
          { $set: { notified: true } }
        );
        console.log(`[BACK_IN_STOCK_NOTIFIED] Notified ${notifiedIds.length} user(s) for ${updatedProduct.name}`);
      }
    }

    // Handle condition-specific stock changes
    for (const newCp of newConditionPricing) {
      const oldCp = oldConditionPricing.find((cp: any) => cp.condition === newCp.condition);
      const oldCondStock = oldCp?.stock ?? 0;
      const newCondStock = newCp.stock ?? 0;

      if (oldCondStock <= 0 && newCondStock > 0) {
        // This specific condition just came back in stock
        const wishlistEntries = await Wishlist.find({
          productId: productObjectId,
          condition: newCp.condition,
          notifyOnRestock: true,
          notified: false,
        }).populate("userId");

        const notifiedIds: string[] = [];

        for (const entry of wishlistEntries) {
          const user = entry.userId as any;
          if (user && user.email) {
            try {
              await sendBackInStockEmail({
                email: user.email,
                name: user.name || "Gamer",
                product: {
                  name: updatedProduct.name,
                  slug: updatedProduct.slug,
                  price: newCp.price,
                  image: updatedProduct.images?.[0]?.url || "",
                },
              });
              notifiedIds.push(entry._id.toString());
            } catch (err) {
              console.error(`[BACK_IN_STOCK_EMAIL_FAILED] for ${user.email}`, err);
            }
          }
        }

        if (notifiedIds.length > 0) {
          await Wishlist.updateMany(
            { _id: { $in: notifiedIds } },
            { $set: { notified: true } }
          );
          console.log(`[BACK_IN_STOCK_NOTIFIED] Notified ${notifiedIds.length} user(s) for ${updatedProduct.name} (${newCp.condition})`);
        }
      }
    }
  } catch (error) {
    console.error("[RESTOCK_NOTIFICATION_ERROR]", error);
  }
}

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

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid product ID format" }, { status: 400 });
    }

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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid product ID format" }, { status: 400 });
    }

    await connectDB();
    const body = await req.json();

    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const oldStock = existingProduct.stock ?? 0;
    const oldConditionPricing = existingProduct.conditionPricing || [];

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

    // Auto-generate slug if cleared/empty, or use provided slug
    let slug = body.slug && typeof body.slug === "string" && body.slug.trim() !== ""
      ? slugify(body.slug)
      : slugify(body.name || existingProduct.name || "product");

    // Check for slug collision with other products
    const existingWithSlug = await Product.findOne({ slug, _id: { $ne: id } });
    if (existingWithSlug) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const badgeValue = body.badge && typeof body.badge === "string" && body.badge.trim() !== "" ? body.badge : null;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        $set: {
          name: body.name,
          slug,
          category: body.category,
          platform: body.platform,
          price: Number(body.price),
          originalPrice: body.originalPrice ? Number(body.originalPrice) : undefined,
          condition: body.condition,
          conditions: body.conditions || [body.condition],
          conditionPricing: body.conditionPricing || [],
          variants: body.variants || {},
          images: body.images || [],
          description: body.description,
          specs: body.specs || [],
          stock: Number(body.stock),
          featured: Boolean(body.featured),
          badge: badgeValue,
        },
      },
      { new: true, runValidators: true }
    );

    if (updatedProduct) {
      const newStock = updatedProduct.stock ?? 0;
      const newConditionPricing = updatedProduct.conditionPricing || [];
      await handleRestockNotifications(id, oldStock, newStock, updatedProduct, oldConditionPricing, newConditionPricing);
    }

    return NextResponse.json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error: any) {
    console.error("[ADMIN_PRODUCT_PUT_ERROR]", error);
    if (error?.code === 11000 || error?.name === "MongoServerError") {
      return NextResponse.json(
        { error: "This URL slug is already used by another product. Please choose a different one." },
        { status: 400 }
      );
    }
    if (error?.name === "ValidationError") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid product ID format" }, { status: 400 });
    }

    await connectDB();
    const body = await req.json();

    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const oldStock = existingProduct.stock ?? 0;
    const oldConditionPricing = existingProduct.conditionPricing || [];

    if (body.badge !== undefined) {
      body.badge = body.badge && typeof body.badge === "string" && body.badge.trim() !== "" ? body.badge : null;
    }

    if (body.slug !== undefined) {
      if (typeof body.slug === "string" && body.slug.trim() !== "") {
        body.slug = slugify(body.slug);
      } else {
        body.slug = slugify(body.name || existingProduct.name || "product");
      }
      const existingWithSlug = await Product.findOne({ slug: body.slug, _id: { $ne: id } });
      if (existingWithSlug) {
        body.slug = `${body.slug}-${Date.now().toString().slice(-4)}`;
      }
    }

    const updateData: any = { ...body };
    if (body.conditionPricing !== undefined) {
      updateData.conditionPricing = body.conditionPricing;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (updatedProduct) {
      const newStock = updatedProduct.stock ?? 0;
      const newConditionPricing = updatedProduct.conditionPricing || [];
      await handleRestockNotifications(id, oldStock, newStock, updatedProduct, oldConditionPricing, newConditionPricing);
    }

    return NextResponse.json({ message: "Product updated", product: updatedProduct });
  } catch (error: any) {
    console.error("[ADMIN_PRODUCT_PATCH_ERROR]", error);
    if (error?.code === 11000 || error?.name === "MongoServerError") {
      return NextResponse.json(
        { error: "This URL slug is already used by another product. Please choose a different one." },
        { status: 400 }
      );
    }
    if (error?.name === "ValidationError") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid product ID format" }, { status: 400 });
    }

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

