"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPKR } from "@/lib/currency";

function getImgUrl(p: any): string {
  if (!p || !p.images || p.images.length === 0) return "/game-station-logo.jpg";
  const img = p.images[0];
  return typeof img === "string" ? img : img.url || "/game-station-logo.jpg";
}

export default function FeaturedGrid() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFeatured() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/products?featured=true");
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products || []);
        } else {
          setError("Failed to load featured products. Please try again.");
        }
      } catch (err) {
        console.error("Failed to load featured products:", err);
        setError("Unable to connect to server. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const [first, second, third, fourth] = products;

  return (
    <section className="bg-[var(--color-platinum)] w-full">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex items-baseline justify-between mb-10 md:mb-14">
          <div>
            <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-volt)] block mb-1">
              Hardware Spotlight
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight text-[var(--color-obsidian)]">
              Featured Consoles &amp; Gear
            </h2>
          </div>
          <Link
            href="/products"
            className="hover-underline text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] hidden md:block"
          >
            Browse All Hardware →
          </Link>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-4">
          {error ? (
            <div className="col-span-2 md:col-span-12 bg-white border border-red-200 p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)]">
                  Unable to Load Featured Hardware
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
          ) : loading ? (
            <>
              {/* Large hero card skeleton — col-span 7 */}
              <div className="col-span-2 md:col-span-7 bg-white border border-[var(--color-titanium)]/20 p-5 flex flex-col justify-between">
                <div className="aspect-[16/10] w-full bg-[var(--color-platinum)] mb-4">
                  <div className="w-full h-full bg-[var(--color-titanium)]/5 animate-pulse" />
                </div>
                <div>
                  <div className="h-3 w-20 bg-[var(--color-titanium)]/5 animate-pulse mb-2" />
                  <div className="h-7 w-3/4 bg-[var(--color-titanium)]/5 animate-pulse mb-2" />
                  <div className="h-4 w-full bg-[var(--color-titanium)]/5 animate-pulse mb-1" />
                  <div className="h-4 w-2/3 bg-[var(--color-titanium)]/5 animate-pulse mb-4" />
                  <div className="pt-4 border-t border-[var(--color-titanium)]/20 flex items-center justify-between">
                    <div className="h-6 w-24 bg-[var(--color-titanium)]/5 animate-pulse" />
                    <div className="h-4 w-32 bg-[var(--color-titanium)]/5 animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Right column skeletons */}
              <div className="col-span-2 md:col-span-5 flex flex-col gap-4">
                {/* Top row: 2 side by side */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-[var(--color-titanium)]/20 p-3.5 flex flex-col justify-between">
                    <div className="aspect-square w-full bg-[var(--color-platinum)] mb-3">
                      <div className="w-full h-full bg-[var(--color-titanium)]/5 animate-pulse" />
                    </div>
                    <div>
                      <div className="h-4 w-full bg-[var(--color-titanium)]/5 animate-pulse mb-1" />
                      <div className="h-4 w-16 bg-[var(--color-titanium)]/5 animate-pulse" />
                    </div>
                  </div>
                  <div className="bg-white border border-[var(--color-titanium)]/20 p-3.5 flex flex-col justify-between">
                    <div className="aspect-square w-full bg-[var(--color-platinum)] mb-3">
                      <div className="w-full h-full bg-[var(--color-titanium)]/5 animate-pulse" />
                    </div>
                    <div>
                      <div className="h-4 w-full bg-[var(--color-titanium)]/5 animate-pulse mb-1" />
                      <div className="h-4 w-16 bg-[var(--color-titanium)]/5 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Bottom: wide card skeleton */}
                <div className="bg-white border border-[var(--color-titanium)]/20 p-4 flex flex-col justify-between flex-1">
                  <div className="aspect-[16/9] w-full bg-[var(--color-platinum)] mb-3">
                    <div className="w-full h-full bg-[var(--color-titanium)]/5 animate-pulse" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="h-4 w-1/2 bg-[var(--color-titanium)]/5 animate-pulse mb-1" />
                      <div className="h-3 w-24 bg-[var(--color-titanium)]/5 animate-pulse" />
                    </div>
                    <div className="h-5 w-20 bg-[var(--color-titanium)]/5 animate-pulse" />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Large hero card — col-span 7 */}
              {first && (
            <Link
              href={`/products/${first.slug}`}
              className="col-span-2 md:col-span-7 group bg-white border border-[var(--color-titanium)]/20 p-5 flex flex-col justify-between hover:border-[var(--color-obsidian)] transition-colors"
            >
              <div className="product-img-wrap relative aspect-[16/10] w-full bg-[var(--color-platinum)] mb-4 overflow-hidden">
                <Image
                  src={getImgUrl(first)}
                  alt={first.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--color-obsidian)] text-white text-[10px] font-body font-bold uppercase tracking-widest">
                  {first.platform}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-[var(--color-volt)] text-white text-[10px] font-body font-bold uppercase tracking-widest">
                  {first.condition}
                </span>
              </div>
              <div>
                <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
                  {first.category}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-[var(--color-obsidian)] mt-1">
                  {first.name}
                </h3>
                <p className="font-body text-sm text-[var(--color-slate)] mt-1 line-clamp-2">
                  {first.description}
                </p>
                <div className="mt-4 flex items-center justify-between pt-4 border-t border-[var(--color-titanium)]/20">
                  <span className="font-body text-xl font-bold text-[var(--color-obsidian)]">
                    {formatPKR(first.price)}
                  </span>
                  <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-volt)] group-hover:translate-x-1 transition-transform">
                    View Specifications →
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Right column — 2 stacked + 1 wide */}
          <div className="col-span-2 md:col-span-5 flex flex-col gap-4">
            {/* Top row: 2 side by side */}
            <div className="grid grid-cols-2 gap-4">
              {second && (
                <Link href={`/products/${second.slug}`} className="group bg-white border border-[var(--color-titanium)]/20 p-3.5 flex flex-col justify-between hover:border-[var(--color-obsidian)] transition-colors">
                  <div className="product-img-wrap relative aspect-square w-full bg-[var(--color-platinum)] mb-3 overflow-hidden">
                    <Image
                      src={getImgUrl(second)}
                      alt={second.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 22vw"
                    />
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-[var(--color-obsidian)] text-white text-[9px] font-body font-bold">
                      {second.platform}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase text-[var(--color-obsidian)] line-clamp-1">
                      {second.name}
                    </h3>
                    <p className="font-body text-sm font-bold text-[var(--color-obsidian)] mt-1">
                      {formatPKR(second.price)}
                    </p>
                  </div>
                </Link>
              )}
              {third && (
                <Link href={`/products/${third.slug}`} className="group bg-white border border-[var(--color-titanium)]/20 p-3.5 flex flex-col justify-between hover:border-[var(--color-obsidian)] transition-colors">
                  <div className="product-img-wrap relative aspect-square w-full bg-[var(--color-platinum)] mb-3 overflow-hidden">
                    <Image
                      src={getImgUrl(third)}
                      alt={third.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 22vw"
                    />
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-[var(--color-obsidian)] text-white text-[9px] font-body font-bold">
                      {third.platform}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase text-[var(--color-obsidian)] line-clamp-1">
                      {third.name}
                    </h3>
                    <p className="font-body text-sm font-bold text-[var(--color-obsidian)] mt-1">
                      {formatPKR(third.price)}
                    </p>
                  </div>
                </Link>
              )}
            </div>

            {/* Bottom: wide card */}
            {fourth && (
              <Link href={`/products/${fourth.slug}`} className="group bg-white border border-[var(--color-titanium)]/20 p-4 flex flex-col justify-between hover:border-[var(--color-obsidian)] transition-colors flex-1">
                <div className="product-img-wrap relative aspect-[16/9] w-full bg-[var(--color-platinum)] mb-3 overflow-hidden">
                  <Image
                    src={getImgUrl(fourth)}
                    alt={fourth.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 42vw"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[var(--color-volt)] text-white text-[9px] font-body font-bold uppercase">
                    {fourth.condition}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase text-[var(--color-obsidian)]">
                      {fourth.name}
                    </h3>
                    <span className="text-xs font-body text-[var(--color-slate)]">
                      {fourth.platform} · {fourth.category}
                    </span>
                  </div>
                  <span className="font-body text-base font-bold text-[var(--color-obsidian)]">
                    {formatPKR(fourth.price)}
                  </span>
                </div>
              </Link>
            )}
          </div>
        </>
          )}
        </div>

        {/* Mobile view-all */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            href="/products"
            className="text-xs font-body font-bold tracking-widest uppercase border-b border-[var(--color-obsidian)] pb-0.5 text-[var(--color-obsidian)]"
          >
            View All Hardware
          </Link>
        </div>
      </div>
    </section>
  );
}