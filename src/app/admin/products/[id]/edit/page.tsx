"use client";

import { use, useEffect, useState } from "react";
import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { IProductImage } from "@/lib/models/Product";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

interface ProductData {
  _id: string;
  name: string;
  slug: string;
  category: string;
  platform: string;
  price: number;
  originalPrice?: number;
  condition: string;
  conditions: string[];
  variants?: {
    editions?: string[];
    colors?: { name: string; hex: string }[];
  };
  images: IProductImage[];
  description: string;
  specs: string[];
  stock: number;
  featured: boolean;
  badge?: string;
}

export default function EditProductPage({ params }: EditProductPageProps) {
  const { id } = use(params);
  const [product, setProduct] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/admin/products/${id}`);
        const data = await res.json();
        if (res.ok) {
          setProduct(data.product);
        } else {
          setError(data.error || "Product not found");
        }
      } catch (err) {
        console.error("Fetch product error:", err);
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="p-12 text-center text-xs font-body font-bold uppercase text-[var(--color-slate)]">
        Loading product details…
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="p-12 text-center flex flex-col items-center gap-4">
        <p className="font-display text-xl font-bold uppercase text-red-600">
          {error || "Product not found"}
        </p>
        <Link
          href="/admin/products"
          className="text-xs font-body font-bold uppercase text-[var(--color-obsidian)] underline"
        >
          ← Back to products list
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-volt)] block mb-1">
          Catalog Management
        </span>
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-[var(--color-obsidian)] truncate">
          Edit Product: {product.name}
        </h1>
      </div>

      <ProductForm initialData={product} isEditing />
    </div>
  );
}
