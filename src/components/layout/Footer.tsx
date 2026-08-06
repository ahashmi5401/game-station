"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const FOOTER_LINKS = {
  Hardware: [
    { label: "PS5 Consoles", href: "/products?category=Consoles" },
    { label: "Xbox Series X", href: "/products?category=Consoles" },
    { label: "Nintendo Switch", href: "/products?category=Consoles" },
    { label: "Retro Hardware", href: "/products?category=Retro%20%26%20Collectibles" },
  ],
  Media: [
    { label: "PS5 Games", href: "/products?category=Games" },
    { label: "Xbox Discs", href: "/products?category=Games" },
    { label: "DualSense Controllers", href: "/products?category=Controllers%20%26%20Audio" },
    { label: "Gaming Audio", href: "/products?category=Controllers%20%26%20Audio" },
  ],
  Support: [
    { label: "15-Day Checking Warranty", href: "/faq" },
    { label: "Hardware Testing", href: "/about" },
    { label: "Shipping & Returns", href: "/returns" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[var(--color-obsidian)] text-white border-t border-[var(--color-titanium)]">
      {/* Top section */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 md:gap-8">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit" aria-label="Game Station home">
              <span className="inline-flex items-center bg-[#2B2A66]">
                <Image
                  src="/game-station-logo.jpg"
                  alt="Game Station"
                  width={828}
                  height={340}
                  className="h-10 w-auto"
                />
              </span>
            </Link>
            <p className="font-body text-sm text-[var(--color-slate)] leading-relaxed max-w-[280px]">
              Next-gen hardware, sealed physical game titles, and 100% certified pre-owned retro consoles.
            </p>
            
            {/* Contact Information */}
            <div className="mt-4 space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-[var(--color-volt)] shrink-0">📍</span>
                <span className="font-body text-xs text-[var(--color-slate)] leading-relaxed">
                  Plot A 1956, Gulzar-e-Hijri Block 1/1, Metrovil Colony, Karachi, 75330
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-volt)] shrink-0">🕐</span>
                <span className="font-body text-xs text-[var(--color-slate)]">
                  Daily: 15:00 - 23:00
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-volt)] shrink-0">📞</span>
                <span className="font-body text-xs text-[var(--color-slate)]">
                  +92 336 2436704
                </span>
              </div>
            </div>
            {/* Newsletter */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3 mt-2"
            >
              <label htmlFor="newsletter-email-input" className="text-[10px] font-body font-semibold tracking-widest uppercase text-[var(--color-slate)]">
                Get Restock & Drop Alerts
              </label>
              <div className="flex border border-[var(--color-titanium)]">
                <input
                  id="newsletter-email-input"
                  aria-label="Email address for restock alerts"
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent px-4 py-3 text-sm font-body text-white placeholder:text-[var(--color-slate)] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to restock alerts"
                  className="px-5 py-3 bg-[var(--color-volt)] text-white text-xs font-body font-bold tracking-widest uppercase hover:opacity-90 transition-opacity"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-4">
              <h3 className="text-[11px] font-body font-bold tracking-widest uppercase text-[var(--color-volt)]">
                {heading}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link, index) => (
                  <li key={`${link.href}-${index}`}>
                    <Link
                      href={link.href}
                      className="text-sm font-body text-[var(--color-slate)] hover:text-white transition-colors hover-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--color-titanium)]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs font-body text-[var(--color-slate)] tracking-wide">
            © 2026 Game Station Inc. All rights reserved. Registered gaming retailer.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy", "Terms", "Returns"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-xs font-body text-[var(--color-slate)] hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
