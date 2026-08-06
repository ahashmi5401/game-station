"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "./ImageUploader";
import { IProductImage } from "@/lib/models/Product";
import { CATEGORIES, PLATFORMS } from "@/lib/data/products";

interface ProductFormData {
  name: string;
  slug: string;
  category: string;
  platform: string;
  price: string;
  originalPrice: string;
  condition: string;
  conditions: string[];
  conditionPricing: { condition: string; price: string; stock: string }[];
  editions: string;
  colors: string;
  images: IProductImage[];
  description: string;
  specs: string;
  stock: string;
  featured: boolean;
  badge: string;
}

interface ProductFormProps {
  initialData?: {
    _id?: string;
    name?: string;
    slug?: string;
    category?: string;
    platform?: string;
    price?: number;
    originalPrice?: number;
    condition?: string;
    conditions?: string[];
    conditionPricing?: { condition: string; price: number; stock: number }[];
    variants?: {
      editions?: string[];
      colors?: { name: string; hex: string }[];
    };
    images?: IProductImage[];
    description?: string;
    specs?: string[];
    stock?: number;
    featured?: boolean;
    badge?: string;
  };
  isEditing?: boolean;
}

export default function ProductForm({ initialData, isEditing = false }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<ProductFormData>({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    category: initialData?.category || "Consoles",
    platform: initialData?.platform || "PS5",
    price: initialData?.price ? String(initialData.price) : "",
    originalPrice: initialData?.originalPrice ? String(initialData.originalPrice) : "",
    condition: initialData?.condition || "Brand New",
    conditions: initialData?.conditions || ["Brand New"],
    conditionPricing: initialData?.conditionPricing
      ? initialData.conditionPricing.map((cp) => ({
          condition: cp.condition,
          price: String(cp.price),
          stock: String(cp.stock),
        }))
      : [],
    editions: initialData?.variants?.editions ? initialData.variants.editions.join(", ") : "",
    colors: initialData?.variants?.colors
      ? initialData.variants.colors.map((c) => `${c.name}:${c.hex}`).join(", ")
      : "",
    images: initialData?.images || [],
    description: initialData?.description || "",
    specs: initialData?.specs ? initialData.specs.join("\n") : "",
    stock: initialData?.stock !== undefined ? String(initialData.stock) : "10",
    featured: initialData?.featured || false,
    badge: initialData?.badge || "",
  });

  function updateField<K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleConditionToggle(cond: string) {
    setForm((prev) => {
      const exists = prev.conditions.includes(cond);
      const updated = exists
        ? prev.conditions.filter((c) => c !== cond)
        : [...prev.conditions, cond];
      
      // Add or remove condition pricing entry
      const updatedPricing = exists
        ? prev.conditionPricing.filter((cp) => cp.condition !== cond)
        : [...prev.conditionPricing, { condition: cond, price: "", stock: "" }];
      
      return { ...prev, conditions: updated, conditionPricing: updatedPricing };
    });
  }

  function handleConditionPricingChange(cond: string, field: "price" | "stock", value: string) {
    setForm((prev) => {
      const existingIndex = prev.conditionPricing.findIndex((cp) => cp.condition === cond);
      
      if (existingIndex >= 0) {
        // Update existing entry
        const updated = [...prev.conditionPricing];
        updated[existingIndex] = { ...updated[existingIndex], [field]: value };
        return { ...prev, conditionPricing: updated };
      } else {
        // Add new entry
        return {
          ...prev,
          conditionPricing: [...prev.conditionPricing, { condition: cond, [field]: value, price: "", stock: "" }],
        };
      }
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Product name is required.");
    if (!form.price || Number(form.price) < 0) return setError("Valid price is required.");
    if (!form.description.trim()) return setError("Description is required.");
    if (form.images.length === 0) return setError("Please upload at least one image.");

    setLoading(true);

    try {
      // Format editions & colors
      const editionsList = form.editions
        ? form.editions.split(",").map((s) => s.trim()).filter(Boolean)
        : undefined;

      const colorsList = form.colors
        ? form.colors
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
            .map((pair) => {
              const [name, hex] = pair.split(":");
              return { name: name?.trim() || "Color", hex: hex?.trim() || "#000000" };
            })
        : undefined;

      const specsList = form.specs
        ? form.specs.split("\n").map((s) => s.trim()).filter(Boolean)
        : [];

      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || undefined,
        category: form.category,
        platform: form.platform,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        condition: form.condition,
        conditions: form.conditions.length > 0 ? form.conditions : [form.condition],
        conditionPricing: form.conditionPricing
          .filter((cp) => cp.price && cp.stock)
          .map((cp) => ({
            condition: cp.condition,
            price: Number(cp.price),
            stock: Number(cp.stock),
          })),
        variants: {
          editions: editionsList,
          colors: colorsList,
        },
        images: form.images,
        description: form.description.trim(),
        specs: specsList,
        stock: Number(form.stock || 0),
        featured: form.featured,
        badge: form.badge ? form.badge : null,
      };

      const url = isEditing
        ? `/api/admin/products/${initialData?._id}`
        : "/api/admin/products";

      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save product");
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      console.error("Save error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong saving the product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-4xl">
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-600 text-xs font-body font-bold">
          ⚠️ {error}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs">
        {/* Name */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Product Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g. PlayStation 5 Slim Console (Disc Edition)"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
          />
        </div>

        {/* Slug */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            URL Slug (auto-generated if empty)
          </label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => updateField("slug", e.target.value)}
            placeholder="ps5-slim-disc-console"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Category *
          </label>
          <select
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none cursor-pointer"
          >
            {CATEGORIES.filter((c) => c !== "All").map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Platform */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Platform *
          </label>
          <select
            value={form.platform}
            onChange={(e) => updateField("platform", e.target.value)}
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none cursor-pointer"
          >
            {PLATFORMS.filter((p) => p !== "All").map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Price (PKR) *
          </label>
          <input
            type="number"
            required
            min="0"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            placeholder="142215"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
          />
        </div>

        {/* Original Price */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Original Price (Optional for Discount display)
          </label>
          <input
            type="number"
            min="0"
            value={form.originalPrice}
            onChange={(e) => updateField("originalPrice", e.target.value)}
            placeholder="150000"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
          />
        </div>

        {/* Stock */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Stock Inventory Count *
          </label>
          <input
            type="number"
            required
            min="0"
            value={form.stock}
            onChange={(e) => updateField("stock", e.target.value)}
            placeholder="10"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
          />
        </div>

        {/* Badge */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Status Badge
          </label>
          <select
            value={form.badge}
            onChange={(e) => updateField("badge", e.target.value)}
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none cursor-pointer"
          >
            <option value="">No Badge</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Top Seller">Top Seller</option>
            <option value="Pre-Owned Certified">Pre-Owned Certified</option>
          </select>
        </div>

        {/* Primary Condition */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Primary Condition *
          </label>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {["Brand New", "Refurbished", "Pre-Owned"].map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => updateField("condition", c)}
                className={`px-3 sm:px-4 py-2 text-xs font-body font-bold uppercase border transition-all ${
                  form.condition === c
                    ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                    : "bg-white text-[var(--color-obsidian)] border-[var(--color-titanium)]/30"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Available Conditions Multi-select */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Available Conditions for Selection
          </label>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {["Brand New", "Refurbished", "Pre-Owned"].map((c) => {
              const active = form.conditions.includes(c);
              return (
                <button
                  type="button"
                  key={c}
                  onClick={() => handleConditionToggle(c)}
                  className={`px-3 py-1.5 text-xs font-body font-bold uppercase border transition-all ${
                    active
                      ? "bg-[var(--color-volt)] text-white border-[var(--color-volt)]"
                      : "bg-white text-[var(--color-slate)] border-[var(--color-titanium)]/20"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Condition-specific Pricing and Stock */}
        {form.conditions.length > 1 && (
          <div className="flex flex-col gap-4 md:col-span-2 bg-[var(--color-platinum)] p-4 border border-[var(--color-titanium)]/20">
            <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
              Condition-specific Price & Stock
            </label>
            {form.conditions.map((cond) => {
              const pricing = form.conditionPricing.find((cp) => cp.condition === cond);
              return (
                <div key={cond} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-body font-bold text-[var(--color-slate)]">
                      {cond} — Price
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={pricing?.price ?? ""}
                      onChange={(e) => handleConditionPricingChange(cond, "price", e.target.value)}
                      placeholder="Price for this condition"
                      className="w-full px-3 py-2 bg-white border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-body font-bold text-[var(--color-slate)]">
                      {cond} — Stock
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={pricing?.stock ?? ""}
                      onChange={(e) => handleConditionPricingChange(cond, "stock", e.target.value)}
                      placeholder="Stock for this condition"
                      className="w-full px-3 py-2 bg-white border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Featured Toggle */}
        <div className="flex items-center gap-3 md:col-span-2 py-2">
          <input
            type="checkbox"
            id="featured-checkbox"
            checked={form.featured}
            onChange={(e) => updateField("featured", e.target.checked)}
            className="w-4 h-4 accent-[var(--color-volt)] cursor-pointer"
          />
          <label htmlFor="featured-checkbox" className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)] cursor-pointer">
            Feature on Homepage ("Featured Consoles & Gear")
          </label>
        </div>
      </div>

      {/* Cloudinary Image Uploader */}
      <div className="bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs">
        <ImageUploader
          images={form.images}
          onChange={(newImages) => updateField("images", newImages)}
        />
      </div>

      {/* Description & Specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs">
        {/* Description */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Product Description *
          </label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Detailed description of hardware features and capabilities…"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)] resize-y"
          />
        </div>

        {/* Specs */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
            Hardware Specifications (One bullet point per line)
          </label>
          <textarea
            rows={4}
            value={form.specs}
            onChange={(e) => updateField("specs", e.target.value)}
            placeholder="1TB Custom NVMe SSD Storage&#10;Ultra HD Blu-ray Disc Drive Included&#10;4K 120Hz Output with HDR Support"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none focus:border-[var(--color-obsidian)] resize-y"
          />
        </div>

        {/* Editions Variant */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Variant Editions (Comma separated)
          </label>
          <input
            type="text"
            value={form.editions}
            onChange={(e) => updateField("editions", e.target.value)}
            placeholder="Disc Edition, Digital Edition"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none"
          />
        </div>

        {/* Colors Variant */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Variant Colors (format: Name:#HEX, Name:#HEX)
          </label>
          <input
            type="text"
            value={form.colors}
            onChange={(e) => updateField("colors", e.target.value)}
            placeholder="Midnight Black:#090A0F, White:#F0F3F6"
            className="w-full px-4 py-2.5 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-end gap-4 pt-2">
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="px-6 py-3 border border-[var(--color-titanium)]/30 text-xs font-body font-bold uppercase hover:bg-gray-100 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3.5 bg-[var(--color-volt)] text-white text-xs font-body font-bold uppercase tracking-wider hover:bg-[var(--color-obsidian)] transition-colors disabled:opacity-60"
        >
          {loading ? "Saving Product…" : isEditing ? "Update Product" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
