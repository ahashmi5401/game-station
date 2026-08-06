"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPKR } from "@/lib/currency";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${encodeURIComponent(slug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.product) {
            setProduct(data.product);
          } else {
            setNotFoundState(true);
          }
        } else {
          setNotFoundState(true);
        }
      } catch (err) {
        console.error("Error loading product detail:", err);
        setNotFoundState(true);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-[var(--color-platinum)] min-h-screen pt-[84px] md:pt-[96px] flex items-center justify-center py-24">
        <p className="font-display text-xl font-bold uppercase text-[var(--color-slate)]">
          Loading hardware specifications…
        </p>
      </div>
    );
  }

  if (notFoundState || !product) {
    notFound();
  }

  return <ProductDetailContent product={product} />;
}

function ProductDetailContent({ product }: { product: any }) {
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
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] block mb-3">
                Condition Selection
              </label>
              <div className="flex flex-wrap gap-2">
                {(product.conditions || product.conditionPricing?.map((cp: any) => cp.condition) || [product.condition]).map((cond: string) => {
                  const cp = product.conditionPricing?.find((c: any) => c.condition === cond);
                  const condStock = cp?.stock ?? product.stock;
                  return (
                    <button
                      key={cond}
                      onClick={() => setSelectedCondition(cond)}
                      disabled={condStock === 0}
                      className={`px-4 py-2 text-xs font-body font-bold uppercase border transition-all ${
                        selectedCondition === cond
                          ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                          : condStock === 0
                          ? "bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed"
                          : "bg-white text-[var(--color-obsidian)] border-[var(--color-titanium)]/40 hover:border-[var(--color-obsidian)]"
                      }`}
                    >
                      {cond} {condStock === 0 ? "(Out of Stock)" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Edition Selector */}
          {product.variants?.editions && (
            <div>
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] block mb-3">
                Console / Disc Edition
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.editions.map((ed: string) => (
                  <button
                    key={ed}
                    onClick={() => setSelectedEdition(ed)}
                    className={`px-4 py-2 text-xs font-body font-bold uppercase border transition-all ${
                      selectedEdition === ed
                        ? "bg-[var(--color-volt)] text-white border-[var(--color-volt)]"
                        : "bg-white text-[var(--color-obsidian)] border-[var(--color-titanium)]/40 hover:border-[var(--color-obsidian)]"
                    }`}
                  >
                    {ed}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          {!isOutOfStock && (
            <div className="flex items-center gap-4">
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
                Quantity:
              </label>
              <div className="flex items-center border border-[var(--color-titanium)]">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-1.5 text-sm hover:text-[var(--color-volt)] font-bold"
                >
                  −
                </button>
                <span className="px-4 py-1.5 text-sm font-body font-bold min-w-[36px] text-center">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(currentStock !== undefined ? Math.min(currentStock, qty + 1) : qty + 1)}
                  disabled={currentStock !== undefined && qty >= currentStock}
                  className="px-3 py-1.5 text-sm hover:text-[var(--color-volt)] font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons: Add to Cart / Wishlist / Notify Me */}
          {isOutOfStock ? (
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => toggleWishlist(productId, true, selectedCondition)}
                id="notify-restock-btn"
                className={`w-full py-4 text-xs font-body font-bold tracking-[0.16em] uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  wishlisted
                    ? "bg-emerald-700 text-white hover:bg-emerald-800"
                    : "bg-[var(--color-volt)] text-white hover:bg-[var(--color-obsidian)] shadow-md"
                }`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill={wishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {wishlisted
                  ? "✓ Restock Notification Active"
                  : "Notify me when back in stock"}
              </button>

              <button
                type="button"
                disabled
                className="w-full py-3 bg-gray-200 text-gray-500 text-xs font-body font-bold tracking-widest uppercase cursor-not-allowed text-center"
              >
                Out of Stock
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                id="add-to-cart-btn"
                className={`flex-1 py-4 text-xs font-body font-bold tracking-[0.16em] uppercase transition-all duration-300 ${
                  added
                    ? "bg-green-700 text-white"
                    : "bg-[var(--color-volt)] text-white hover:bg-[var(--color-obsidian)]"
                }`}
              >
                {added ? "✓ Added to Cart" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(productId)}
                id="wishlist-toggle-btn"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`px-4 py-4 border text-xs font-body font-bold transition-all flex items-center justify-center gap-2 ${
                  wishlisted
                    ? "bg-obsidian text-white border-obsidian"
                    : "border-titanium/40 text-obsidian hover:border-obsidian"
                }`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={wishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={wishlisted ? "text-volt" : ""}
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
            </div>
          )}

          <div className="h-px bg-[var(--color-titanium)]/20" />

          {/* Specifications list */}
          {Array.isArray(product.specs) && product.specs.length > 0 && (
            <div>
              <h3 className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-3">
                Hardware Specifications
              </h3>
              <ul className="flex flex-col gap-2">
                {product.specs.map((spec: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-body text-[var(--color-obsidian)] opacity-85">
                    <span className="text-[var(--color-volt)] font-bold">✓</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="h-px bg-[var(--color-titanium)]/20" />

          {/* Description */}
          <div>
            <p className="font-body text-xs leading-relaxed text-[var(--color-slate)]">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
