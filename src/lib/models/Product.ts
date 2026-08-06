import mongoose, { Document, Model, Schema } from "mongoose";

// ─── Interfaces ─────────────────────────────────────────────────────
export interface IProductImage {
  url: string;
  publicId: string | null; // null for legacy/seeded images not on Cloudinary
}

export interface IProductColor {
  name: string;
  hex: string;
}

export interface IProductConditionPricing {
  condition: "Brand New" | "Refurbished" | "Pre-Owned";
  price: number;
  stock: number;
}

export interface IProductVariants {
  editions?: string[];
  colors?: IProductColor[];
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  category:
    | "Consoles"
    | "Games"
    | "Controllers & Audio"
    | "Retro & Collectibles"
    | "Accessories";
  platform:
    | "PS5"
    | "PS4"
    | "Xbox Series X"
    | "Nintendo Switch"
    | "Retro"
    | "Multi-Platform";
  price: number;
  originalPrice?: number;
  condition: "Brand New" | "Refurbished" | "Pre-Owned";
  conditions: string[];
  conditionPricing: IProductConditionPricing[];
  variants: IProductVariants;
  images: IProductImage[];
  description: string;
  specs: string[];
  stock: number;
  featured: boolean;
  badge?: string;
  rating?: number;
  reviewCount?: number;
  inStock: boolean; // virtual
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ─────────────────────────────────────────────────────────
const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [200, "Name cannot exceed 200 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Consoles",
        "Games",
        "Controllers & Audio",
        "Retro & Collectibles",
        "Accessories",
      ],
    },
    platform: {
      type: String,
      required: [true, "Platform is required"],
      enum: [
        "PS5",
        "PS4",
        "Xbox Series X",
        "Nintendo Switch",
        "Retro",
        "Multi-Platform",
      ],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be non-negative"],
    },
    originalPrice: {
      type: Number,
      min: [0, "Original price must be non-negative"],
    },
    condition: {
      type: String,
      required: [true, "Condition is required"],
      enum: ["Brand New", "Refurbished", "Pre-Owned"],
    },
    conditions: {
      type: [String],
      default: [],
    },
    conditionPricing: {
      type: [
        {
          condition: {
            type: String,
            enum: ["Brand New", "Refurbished", "Pre-Owned"],
            required: true,
          },
          price: {
            type: Number,
            required: true,
          },
          stock: {
            type: Number,
            required: true,
            default: 0,
          },
        },
      ],
      default: [],
    },
    variants: {
      editions: { type: [String], default: undefined },
      colors: {
        type: [
          {
            name: { type: String, required: true },
            hex: { type: String, required: true },
          },
        ],
        default: undefined,
      },
    },
    images: {
      type: [
        {
          url: { type: String, required: true },
          publicId: { type: String, default: null },
        },
      ],
      default: [],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    specs: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      default: 10,
      min: [0, "Stock cannot be negative"],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    badge: {
      type: String,
      enum: [
        "In Stock",
        "Low Stock",
        "Top Seller",
        "Pre-Owned Certified",
        null,
      ],
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─── Virtual: inStock ───────────────────────────────────────────────
ProductSchema.virtual("inStock").get(function () {
  return this.stock > 0;
});

// ─── Indexes ────────────────────────────────────────────────────────
ProductSchema.index({ category: 1 });
ProductSchema.index({ platform: 1 });
ProductSchema.index({ featured: 1 });
ProductSchema.index({ name: "text" });

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export async function getProductBySlug(slug: string) {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    const product = await Product.findOne({ slug }).lean();
    return product;
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    return null;
  }
}

export default Product;
