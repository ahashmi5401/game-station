"use client";

import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";
import { formatPKR } from "@/lib/currency";
import { getProductById } from "@/lib/data/products";

export default function WishlistPage() {
  const { wishlist, isLoading, removeFromWishlist } = useWishlist();

  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[72px] md:pt-[84px]">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-10 md:py-16">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-2 text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)] mb-6"
          aria-label="Breadcrumb"
        >
          <Link href="/account" className="hover:text-[var(--color-void)] transition-colors">
            Account
          </Link>
          <span>/</span>
          <span className="text-[var(--color-void)] font-bold">My Wishlist</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[var(--color-ash)] pb-6 mb-10 gap-4">
          <div>
            <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-cinnabar)] block mb-1">
              Saved Favorites &amp; Alerts
            </span>
            <h1 className="font-display text-4xl md:text-5xl italic text-[var(--color-void)]">
              Your Wishlist
            </h1>
          </div>
          <p className="font-body text-sm text-[var(--color-umber)] font-medium">
            {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        {/* Wishlist Content */}
        {isLoading ? (
          <div className="py-24 text-center">
            <p className="font-display text-xl font-bold uppercase text-[var(--color-umber)]">
              Loading your saved hardware…
            </p>
          </div>
        ) : wishlist.length === 0 ? (
          <div className="bg-white border border-[var(--color-ash)] p-12 text-center max-w-[600px] mx-auto flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-[var(--color-slate)] mb-2">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <h2 className="font-display text-2xl italic text-[var(--color-void)]">
              Your wishlist is empty.
            </h2>
            <p className="font-body text-sm text-[var(--color-umber)] max-w-[400px]">
              Browse our catalog of verified consoles, games, and retro gear to save your favorites or get notified on restocks.
            </p>
            <Link
              href="/products"
              className="mt-2 px-8 py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase hover:bg-[var(--color-abyss)] transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => {
              const productIdStr = typeof item.productId === "object" && item.productId !== null
                ? item.productId._id || item.productId.id
                : item.productId;
              const product = getProductById(productIdStr);
              if (!product) return null;

              const productId = product.id;
              const isOutOfStock = product.stock !== undefined ? product.stock <= 0 : !product.inStock;

              return (
                <div key={item._id} className="flex flex-col bg-white border border-[var(--color-ash)] overflow-hidden">
                  <ProductCard product={product} />

                  {/* Wishlist Status & Quick Controls Footer */}
                  <div className="p-3 bg-slate-50 border-t border-[var(--color-ash)] flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[11px] font-body">
                      <span className="font-bold text-[var(--color-slate)] uppercase tracking-wider">
                        Status:
                      </span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-xs uppercase ${
                          isOutOfStock
                            ? "bg-rose-100 text-rose-700"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {isOutOfStock ? "Out of Stock" : "In Stock"}
                      </span>
                    </div>

                    {item.notifyOnRestock && (
                      <div className="flex items-center gap-1.5 text-[11px] font-body text-emerald-700 font-medium">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        Restock Alert Active
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(productId)}
                      className="w-full py-2 text-[11px] font-body font-bold text-red-600 hover:text-red-800 uppercase border border-red-200 hover:bg-red-50 transition-colors mt-1"
                    >
                      Remove from Wishlist
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
