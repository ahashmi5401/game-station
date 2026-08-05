"use client";

import { useState, use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug, Product } from "@/lib/data/products";
import { formatPKR } from "@/lib/currency";
import { useCart } from "@/hooks/useCart";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return <ProductDetailContent product={product} />;
}

function ProductDetailContent({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedCondition, setSelectedCondition] = useState<string>(
    product.condition
  );
  const [selectedEdition, setSelectedEdition] = useState<string>(
    product.variants.editions ? product.variants.editions[0] : "Standard"
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem({
      productId: product.id,
      name: `${product.name} (${selectedCondition})`,
      price: product.price,
      image: product.images[0],
      condition: selectedCondition,
      edition: selectedEdition,
      quantity: qty,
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
          <span className="text-[var(--color-obsidian)] truncate max-w-[200px] sm:max-w-none">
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
              src={product.images[activeImage]}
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
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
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
              <span className="text-[10px] font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
                {product.badge || "Verified Hardware"}
              </span>
            </div>

            <h1 className="font-display text-2xl md:text-3xl font-bold uppercase text-[var(--color-obsidian)] leading-snug break-words">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="font-body text-3xl font-bold text-[var(--color-obsidian)]">
                {formatPKR(product.price)}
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
          {product.variants.conditions && (
            <div>
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] block mb-3">
                Condition Selection
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.conditions.map((cond) => (
                  <button
                    key={cond}
                    onClick={() => setSelectedCondition(cond)}
                    className={`px-4 py-2 text-xs font-body font-bold uppercase border transition-all ${
                      selectedCondition === cond
                        ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                        : "bg-white text-[var(--color-obsidian)] border-[var(--color-titanium)]/40 hover:border-[var(--color-obsidian)]"
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Edition Selector */}
          {product.variants.editions && (
            <div>
              <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] block mb-3">
                Console / Disc Edition
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.editions.map((ed) => (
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
                onClick={() => setQty(qty + 1)}
                className="px-3 py-1.5 text-sm hover:text-[var(--color-volt)] font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            id="add-to-cart-btn"
            className={`w-full py-4 text-xs font-body font-bold tracking-[0.16em] uppercase transition-all duration-300 ${
              added
                ? "bg-green-700 text-white"
                : "bg-[var(--color-volt)] text-white hover:bg-[var(--color-obsidian)]"
            }`}
          >
            {added ? "✓ Added to Cart" : "Add to Cart"}
          </button>

          <div className="h-px bg-[var(--color-titanium)]/20" />

          {/* Specifications list */}
          <div>
            <h3 className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-3">
              Hardware Specifications
            </h3>
            <ul className="flex flex-col gap-2">
              {product.specs.map((spec, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-body text-[var(--color-obsidian)] opacity-85">
                  <span className="text-[var(--color-volt)] font-bold">✓</span>
                  {spec}
                </li>
              ))}
            </ul>
          </div>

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
