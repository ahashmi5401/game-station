"use client";

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[100dvh] bg-obsidian text-white overflow-hidden flex flex-col justify-between pt-[84px] md:pt-[96px]"
      aria-label="Hero"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=1400&auto=format&fit=crop&q=80"
          alt="Game Station — Next Gen Hardware & Consoles"
          fill
          className="object-cover object-center opacity-35"
          priority
          sizes="100vw"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end flex-1 px-5 md:px-10 pt-12 pb-16 md:pb-24 max-w-[1400px] mx-auto w-full">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-volt animate-pulse" />
          <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-volt">
            Verified Hardware Restock · AW26
          </span>
        </div>

        {/* Main headline */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.02] text-white mb-6 max-w-[850px] uppercase tracking-tight">
          Next-Gen Hardware.
          <br />
          <span className="text-slate">Archived Classics.</span>
        </h1>

        <p className="font-body text-sm md:text-base text-platinum opacity-85 max-w-[480px] leading-relaxed mb-8 md:mb-10">
          From sealed PlayStation 5 Slim consoles to restored Game Boy Color hardware and physical Blu-ray game discs. Tested with a 1-year Game Station warranty.
        </p>

        {/* Buttons with explicit padding and clean gap */}
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/products?category=Consoles"
            id="hero-cta-consoles"
            className="inline-flex items-center justify-center px-8 py-4 bg-volt text-white text-xs font-body font-bold tracking-[0.16em] uppercase hover:bg-white hover:text-obsidian transition-all duration-300 shadow-md"
          >
            Explore Consoles
          </Link>
          <Link
            href="/products?category=Games"
            id="hero-cta-games"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-white text-xs font-body font-bold tracking-[0.16em] uppercase hover:bg-white/10 hover:border-white transition-all duration-300"
          >
            Browse Games
          </Link>
        </div>

        {/* Spec Pill bar */}
        <div className="mt-12 pt-8 border-t border-titanium/60 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-[900px]">
          {[
            { label: "Hardware Guarantee", val: "1-Year Warranty" },
            { label: "Refurbished Units", val: "48-Hr Burn-In Tested" },
            { label: "Physical Media", val: "100% Original Discs" },
            { label: "Express Shipping", val: "Insured Dispatch" },
          ].map((item) => (
            <div key={item.label}>
              <span className="text-[10px] font-body font-bold tracking-widest uppercase text-slate block">
                {item.label}
              </span>
              <span className="text-xs font-body font-bold text-white block mt-1">
                {item.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
