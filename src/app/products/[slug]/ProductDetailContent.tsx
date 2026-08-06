"use client";

import { useState } from "react";
import Image from "next/image";
import { formatPKR } from "@/lib/currency";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import { ProductSchema, BreadcrumbListSchema } from "@/components/seo/StructuredData";

interface ProductDetailContentProps {
  product: any;
}

export default function ProductDetailContent({ product }: ProductDetailContentProps) {
  const [activeImage, setActiveImage] = useState(0);
  
  // Default to first condition with stock > 0, otherwise first condition
  const defaultCondition = (() => {
    if (product.conditionPricing && product.conditionPricing.length > 0) {
      const firstInStock = product.conditionPricing.find((cp: any) => cp.stock > 0);
      if (firstInStock) return firstInStock.condition;
      return product.conditionPricing[0].condition;
    }
    return product.condition || "Brand New";
  })();

  const [selectedCondition, setSelectedCondition] = useState<string>(defaultCondition);
  const [selectedEdition, setSelectedEdition] = useState<string>(
    product.variants?.editions ? product.variants.editions[0] : "Standard"
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const productId = product._id || product.id;
  const wishlisted = isInWishlist(productId);

  // Get condition-specific price and stock, fall back to base values
  const conditionPricing = product.conditionPricing?.find((cp: any) => cp.condition === selectedCondition);
  const currentPrice = conditionPricing?.price ?? product.price;
  const currentStock = conditionPricing?.stock ?? product.stock;
  const isOutOfStock = currentStock <= 0;

  const imageUrls: string[] = Array.isArray(product.images) && product.images.length > 0
    ? product.images.map((img: any) => (typeof img === "string" ? img : img.url || "/game-station-logo.jpg"))
    : ["/game-station-logo.jpg"];

  function handleAddToCart() {
    addItem({
      productId: product._id || product.id,
      name: `${product.name} (${selectedCondition})`,
      price: currentPrice,
      image: imageUrls[0],
      condition: selectedCondition,
      edition: selectedEdition,
      quantity: qty,
      stock: currentStock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="bg-[var(--color-platinum)] min-h-screen pt-[84px] md:pt-[96px]">
      <ProductSchema product={product} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", item: "https://game-station-a5h2.vercel.app" },
          { name: "Hardware Catalog", item: "https://game-station-a5h2.vercel.app/products" },
          { name: product.name, item: `https://game-station-a5h2.vercel.app/products/${product.slug}` },
        ]}
      />
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-4 pb-0">
        <nav
          className="flex items-center gap-2 text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-[var(--color-obsidian)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[var(--color-obsidian)] transition-colors">
            Hardware Catalog
          </Link>
          <span>/</span>
          <span className="text-[var(--color-obsidian)] truncate max-w-[200px] sm:max-w-none font-bold">
            {product.name}
          </span>
        </nav>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-6 md:py-12 grid grid-cols-1 md:grid-cols-[1fr_480px] lg:grid-cols-[1fr_540px] gap-8 md:gap-14 items-start">
        {/* ─── Gallery ─── */}
        <div className="flex flex-col gap-4 w-full">
          {/* Main image */}
          <div className="relative aspect-[4/3] w-full bg-white border border-[var(--color-titanium)]/20 overflow-hidden">
            <Image
              src={imageUrls[activeImage] || imageUrls[0]}
              alt={product.name}
              fill
              className="object-cover transition-opacity duration-300"
              sizes="(max-width: 768px) 100vw, 55vw"
              priority
            />
            <span className="absolute top-4 left-4 px-3 py-1 bg-[var(--color-obsidian)] text-white text-xs font-body font-bold tracking-widest uppercase z-10">
              {product.platform}
            </span>
            <span className="absolute top-4 right-4 px-3 py-1 bg-[var(--color-volt)] text-white text-xs font-body font-bold tracking-widest uppercase z-10">
              {selectedCondition}
            </span>
          </div>

          {/* Thumbnails */}
          {imageUrls.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {imageUrls.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative shrink-0 w-24 h-20 bg-white border overflow-hidden transition-all ${
                    activeImage === i
                      ? "border-[var(--color-obsidian)] ring-2 ring-[var(--color-obsidian)]"
                      : "border-[var(--color-titanium)]/30 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" sizes="96px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ─── Product Details Sidebar ─── */}
        <div className="bg-white border border-[var(--color-titanium)]/20 p-6 md:p-8 flex flex-col gap-6 w-full max-w-full overflow-hidden md:sticky md:top-[96px]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-body font-bold tracking-widest uppercase text-[var(--color-volt)]">
                {product.category}
              </span>
              <span className="text-[var(--color-slate)]">•</span>
              <span className={`text-[10px] font-body font-bold tracking-widest uppercase ${isOutOfStock ? "text-red-600 font-extrabold" : "text-[var(--color-slate)]"}`}>
                {isOutOfStock ? "Out of Stock" : (currentStock <= 5 ? "Low Stock" : (product.badge || "Verified Hardware"))}
              </span>
            </div>

            <h1 className="font-display text-2xl md:text-3xl font-bold uppercase text-[var(--color-obsidian)] leading-snug break-words">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="font-body text-3xl font-bold text-[var(--color-obsidian)]">
                {formatPKR(currentPrice)}
              </span>
              {product.originalPrice && (
                <span className="font-body text-base text-[var(--color-slate)] line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <div className="h-px bg-[var(--color-titanium)]/20" />

          {/* Condition Selector */}
          {(product.conditions?.length > 1 || product.conditionPricing?.length > 1) && (
            <div>
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-umber)] mb-3 block">
                Condition
              </label>
              <div className="flex flex-wrap gap-2">
                {(product.conditionPricing?.length > 0 ? product.conditionPricing.map((cp: any) => cp.condition) : product.conditions || [product.condition]).map((cond: string) => {
                  const cp = product.conditionPricing?.find((c: any) => c.condition === cond);
                  const stock = cp?.stock ?? product.stock;
                  const condPrice = cp?.price ?? product.price;
                  
                  return (
                    <button
                      key={cond}
                      onClick={() => setSelectedCondition(cond)}
                      disabled={stock <= 0}
                      className={`px-4 py-2 border text-xs font-body font-bold tracking-widest uppercase transition-all ${
                        selectedCondition === cond
                          ? "border-[var(--color-obsidian)] bg-[var(--color-obsidian)] text-white"
                          : stock <= 0
                          ? "border-[var(--color-ash)] text-[var(--color-slate)] opacity-50 cursor-not-allowed"
                          : "border-[var(--color-titanium)]/30 text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)]"
                      }`}
                    >
                      {cond} — {formatPKR(condPrice)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Edition Selector */}
          {product.variants?.editions && product.variants.editions.length > 1 && (
            <div>
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-umber)] mb-3 block">
                Edition
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.editions.map((edition: string) => (
                  <button
                    key={edition}
                    onClick={() => setSelectedEdition(edition)}
                    className={`px-4 py-2 border text-xs font-body font-bold tracking-widest uppercase transition-all ${
                      selectedEdition === edition
                        ? "border-[var(--color-obsidian)] bg-[var(--color-obsidian)] text-white"
                        : "border-[var(--color-titanium)]/30 text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)]"
                    }`}
                  >
                    {edition}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.variants?.colors && product.variants.colors.length > 1 && (
            <div>
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-umber)] mb-3 block">
                Color
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.colors.map((color: any) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedEdition(color.name)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedEdition === color.name
                        ? "border-[var(--color-obsidian)] ring-2 ring-[var(--color-obsidian)] ring-offset-2"
                        : "border-[var(--color-titanium)]/30 hover:border-[var(--color-obsidian)]"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-umber)] mb-3 block">
              Quantity
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                disabled={qty <= 1}
                className="w-10 h-10 border border-[var(--color-titanium)]/30 flex items-center justify-center text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                −
              </button>
              <span className="font-body text-lg font-bold text-[var(--color-obsidian)] w-12 text-center">
                {qty}
              </span>
              <button
                onClick={() => setQty(Math.min(currentStock, qty + 1))}
                disabled={qty >= currentStock}
                className="w-10 h-10 border border-[var(--color-titanium)]/30 flex items-center justify-center text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full py-4 text-xs font-body font-bold tracking-widest uppercase transition-all ${
                isOutOfStock
                  ? "bg-[var(--color-ash)] text-[var(--color-slate)] cursor-not-allowed"
                  : added
                  ? "bg-green-600 text-white"
                  : "bg-[var(--color-obsidian)] text-white hover:bg-[var(--color-abyss)]"
              }`}
            >
              {isOutOfStock ? "Out of Stock" : added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
            <button
              onClick={() => toggleWishlist(productId)}
              className={`w-full py-4 border text-xs font-body font-bold tracking-widest uppercase transition-all ${
                wishlisted
                  ? "border-[var(--color-cinnabar)] text-[var(--color-cinnabar)]"
                  : "border-[var(--color-titanium)]/30 text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)]"
              }`}
            >
              {wishlisted ? "♥ Wishlisted" : "♡ Add to Wishlist"}
            </button>
          </div>

          {/* Platform Badge */}
          <div className="flex items-center gap-2 pt-2">
            <span className="text-[10px] font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
              Platform:
            </span>
            <span className="px-2 py-1 bg-[var(--color-platinum)] text-[10px] font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)]">
              {product.platform}
            </span>
          </div>
        </div>
      </div>

      {/* ─── Product Details Section ─── */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Description */}
        <div className="lg:col-span-2">
          <h2 className="font-display text-2xl font-bold uppercase text-[var(--color-obsidian)] mb-6">
            Product Description
          </h2>
          <div className="prose prose-sm max-w-none">
            <p className="font-body text-sm text-[var(--color-obsidian)] opacity-85 leading-relaxed mb-4">
              {product.description}
            </p>
            <p className="font-body text-sm text-[var(--color-obsidian)] opacity-85 leading-relaxed mb-4">
              This {selectedCondition.toLowerCase()} {product.name} has been tested and verified by Game Station technicians. All hardware undergoes rigorous inspection for thermal performance, power delivery, and functionality before being listed for sale.
            </p>
            <div className="bg-[var(--color-platinum)] border border-[var(--color-titanium)]/20 p-4 my-6">
              <h3 className="font-display text-sm font-bold uppercase text-[var(--color-obsidian)] mb-3">
                Condition & Testing Information
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] shrink-0">✓</span>
                  <span className="font-body text-sm text-[var(--color-obsidian)] opacity-85">
                    <strong>Condition:</strong> {selectedCondition} - {selectedCondition === "Brand New" ? "Sealed in original packaging with 15-Day Checking Warranty" : selectedCondition === "Refurbished" ? "Professionally restored to factory specifications with new components where needed" : "Pre-owned but thoroughly tested and certified for full functionality"}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] shrink-0">✓</span>
                  <span className="font-body text-sm text-[var(--color-obsidian)] opacity-85">
                    <strong>Testing Process:</strong> All consoles undergo thermal stress testing, power delivery verification, optical drive inspection, and controller input testing
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] shrink-0">✓</span>
                  <span className="font-body text-sm text-[var(--color-obsidian)] opacity-85">
                    <strong>What's Included:</strong> Console, controller(s), power cable, and HDMI cable. Original packaging may vary based on condition
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] shrink-0">✓</span>
                  <span className="font-body text-sm text-[var(--color-obsidian)] opacity-85">
                    <strong>Warranty:</strong> 15-Day Checking Warranty on all hardware for peace of mind
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div className="mt-8">
              <h3 className="font-display text-xl font-bold uppercase text-[var(--color-obsidian)] mb-4">
                Hardware Specifications
              </h3>
              <ul className="space-y-2">
                {product.specs.map((spec: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[var(--color-volt)] mt-1">›</span>
                    <span className="font-body text-sm text-[var(--color-obsidian)] opacity-85">
                      {spec}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white border border-[var(--color-titanium)]/20 p-6">
            <h3 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)] mb-4">
              Condition Details
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
                  Condition
                </span>
                <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)]">
                  {selectedCondition}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
                  Availability
                </span>
                <span className={`text-xs font-body font-bold tracking-widest uppercase ${isOutOfStock ? "text-red-600" : "text-green-600"}`}>
                  {isOutOfStock ? "Out of Stock" : `In Stock (${currentStock})`}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
                  Testing
                </span>
                <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-volt)]">
                  Certified
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[var(--color-titanium)]/20 p-6">
            <h3 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)] mb-4">
              Need Help?
            </h3>
            <p className="font-body text-sm text-[var(--color-obsidian)] opacity-85 leading-relaxed mb-4">
              Have questions about this product? Our team is here to help you make the right choice.
            </p>
            <Link
              href="/contact"
              className="inline-block px-6 py-3 bg-[var(--color-obsidian)] text-white text-xs font-body font-bold tracking-widest uppercase hover:bg-[var(--color-abyss)] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
