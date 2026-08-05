"use client";

import { useState, Suspense, useEffect } from "react";
import { CATEGORIES, PLATFORMS } from "@/lib/data/products";
import ProductCard from "@/components/product/ProductCard";
import { useSearchParams } from "next/navigation";

const SORT_OPTIONS = [
  { label: "Featured Gear", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: Top Rated", value: "rating" },
];

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[var(--color-platinum)] min-h-screen pt-[76px] flex items-center justify-center">
          <p className="font-display text-xl font-bold uppercase text-[var(--color-slate)]">
            Loading Game Station Catalog…
          </p>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "All";
  const platformFromUrl = searchParams.get("platform") || "All";

  const [activeCategory, setActiveCategory] = useState(categoryFromUrl);
  const [activePlatform, setActivePlatform] = useState(platformFromUrl);
  const [sort, setSort] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);

  const [productsList, setProductsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setActiveCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    setActivePlatform(platformFromUrl);
  }, [platformFromUrl]);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);
        const params = new URLSearchParams();
        if (activeCategory !== "All") params.set("category", activeCategory);
        if (activePlatform !== "All") params.set("platform", activePlatform);
        if (sort) params.set("sort", sort);

        const res = await fetch(`/api/products?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setProductsList(data.products || []);
        } else {
          setError("Failed to load products. Please try again.");
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Unable to connect to server. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [activeCategory, activePlatform, sort]);

  return (
    <div className="bg-[var(--color-platinum)] min-h-screen pt-[76px]">
      {/* Page header */}
      <div className="border-b border-[var(--color-titanium)]/20 bg-white w-full">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-10 md:py-14">
          <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-volt)] block mb-1">
            Catalog
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-[var(--color-obsidian)]">
            {activeCategory === "All" ? "Consoles & Gaming Hardware" : activeCategory}
          </h1>
          <p className="font-body text-sm text-[var(--color-slate)] mt-2 font-medium">
            Showing {productsList.length} verified products
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        {/* Filter/sort bar */}
        <div className="py-6 border-b border-[var(--color-titanium)]/20 flex flex-col gap-5">
          {/* Categories (desktop) & Sort Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Categories — desktop */}
            <div className="hidden md:flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-body font-bold tracking-wider uppercase transition-colors border ${
                    activeCategory === cat
                      ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                      : "bg-white text-[var(--color-obsidian)] border-[var(--color-titanium)]/30 hover:border-[var(--color-obsidian)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort & Mobile Filter Toggle */}
            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="md:hidden text-xs font-body font-bold tracking-wider uppercase text-[var(--color-obsidian)] flex items-center gap-2 px-3.5 py-2 border border-[var(--color-obsidian)] bg-white shadow-xs"
              >
                Category {filterOpen ? "▲" : "▼"}
              </button>

              <div className="flex items-center gap-2">
                <label htmlFor="product-sort-select" className="text-xs font-body font-bold tracking-wider uppercase text-[var(--color-slate)] shrink-0">
                  Sort:
                </label>
                <select
                  id="product-sort-select"
                  aria-label="Sort products catalog"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="text-xs font-body font-bold text-[var(--color-obsidian)] bg-white border border-[var(--color-titanium)]/30 px-3 py-2 outline-none cursor-pointer uppercase tracking-wider"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Platform Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-3 border-t border-[var(--color-titanium)]/10">
            <span className="text-xs font-body font-bold tracking-wider uppercase text-[var(--color-slate)] shrink-0">
              Platform:
            </span>
            <div className="relative w-full overflow-hidden">
              <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-x-visible no-scrollbar py-0.5 scroll-smooth">
                {PLATFORMS.map((plat) => (
                  <button
                    key={plat}
                    onClick={() => setActivePlatform(plat)}
                    className={`px-3 py-1.5 text-[11px] font-body font-bold uppercase shrink-0 transition-colors ${
                      activePlatform === plat
                        ? "bg-[var(--color-volt)] text-white shadow-sm"
                        : "bg-white text-[var(--color-obsidian)] border border-[var(--color-titanium)]/30 hover:border-[var(--color-obsidian)]"
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[var(--color-platinum)] to-transparent sm:hidden" />
            </div>
          </div>
        </div>

        {/* Mobile Filter Panel */}
        {filterOpen && (
          <div className="md:hidden py-4 border-b border-[var(--color-titanium)] flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setFilterOpen(false);
                }}
                className={`px-3 py-2 text-xs font-body font-bold uppercase border ${
                  activeCategory === cat
                    ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                    : "bg-white text-[var(--color-obsidian)] border-[var(--color-titanium)]/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="py-24 text-center">
            <p className="font-display text-xl font-bold uppercase text-[var(--color-slate)]">
              Updating hardware list…
            </p>
          </div>
        ) : error ? (
          <div className="py-24 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[var(--color-obsidian)]">
                Unable to Load Products
              </h3>
              <p className="font-body text-sm text-[var(--color-slate)] max-w-md">
                {error}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-[var(--color-volt)] text-white text-xs font-body font-bold uppercase tracking-wider hover:bg-[var(--color-obsidian)] transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : productsList.length === 0 ? (
          <div className="py-24 text-center">
            <h3 className="font-display text-2xl font-bold uppercase text-[var(--color-obsidian)]">
              No Hardware Found Matching Criteria.
            </h3>
            <button
              onClick={() => {
                setActiveCategory("All");
                setActivePlatform("All");
              }}
              className="mt-4 px-6 py-3 bg-[var(--color-volt)] text-white text-xs font-body font-bold uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
            {productsList.map((product, i) => (
              <ProductCard key={product._id || product.id} product={product} priority={i < 4} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
