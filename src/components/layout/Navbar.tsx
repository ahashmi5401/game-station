"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/hooks/useCart";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import MobileDrawer from "./MobileDrawer";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Consoles", href: "/products?category=Consoles" },
  { label: "Games", href: "/products?category=Games" },
  { label: "Controllers & Audio", href: "/products?category=Controllers%20%26%20Audio" },
  { label: "Retro", href: "/products?category=Retro%20%26%20Collectibles" },
];

export default function Navbar() {
  const pathname = usePathname();

  // Hide Navbar on admin routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const { data: session } = useSession();
  const { totalItems, openCart } = useCart();
  const count = totalItems();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prevCount = useRef(count);
  const [badgeClass, setBadgeClass] = useState("");

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Safe badge animation handling without mutating ref during render
  useEffect(() => {
    if (prevCount.current !== count) {
      setBadgeClass("badge-pop");
      prevCount.current = count;
      const timer = setTimeout(() => setBadgeClass(""), 300);
      return () => clearTimeout(timer);
    }
  }, [count]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-platinum border-b border-titanium/30 shadow-sm text-obsidian"
            : "bg-obsidian text-platinum border-b border-titanium/30"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between h-[64px] md:h-[76px]">
          {/* Logo */}
          <Link href="/" className="group" title="Go to Home" aria-label="Game Station home">
            <span className="inline-flex items-center justify-center p-1 rounded bg-[#050c17]">
              <Image
                src="/game-station-logo.jpg"
                alt="Game Station"
                width={828}
                height={340}
                priority
                className="h-8 md:h-9 w-auto object-contain"
              />
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`hover-underline text-xs font-body font-bold tracking-wider uppercase transition-opacity ${
                  scrolled
                    ? "text-obsidian opacity-85 hover:opacity-100"
                    : "text-white opacity-90 hover:opacity-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-5">
            {session ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/account"
                  className={`text-xs font-body font-bold uppercase tracking-wider transition-opacity ${
                    scrolled ? "text-obsidian" : "text-white"
                  }`}
                >
                  Account
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-xs font-body font-bold uppercase text-slate hover:text-volt transition-colors"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className={`text-xs font-body font-bold uppercase tracking-wider transition-opacity ${
                  scrolled ? "text-obsidian" : "text-white"
                }`}
              >
                Sign in
              </Link>
            )}

            <button
              onClick={openCart}
              aria-label={`Cart — ${count} items`}
              className={`relative flex items-center gap-2 text-xs font-body font-bold tracking-widest uppercase transition-colors px-3.5 py-2 border ${
                scrolled
                  ? "border-obsidian text-obsidian hover:bg-obsidian hover:text-white"
                  : "border-white/30 text-white hover:border-white"
              }`}
            >
              <CartIcon />
              <span>Cart</span>
              {count > 0 && (
                <span className={`ml-1 px-1.5 py-0.5 bg-volt text-white text-[10px] font-bold ${badgeClass}`}>
                  {count}
                </span>
              )}
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={openCart} aria-label={`Cart — ${count} items`} className="relative p-1">
              <CartIcon />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-volt text-white text-[10px] flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </button>
            <button onClick={() => setDrawerOpen(true)} aria-label="Open menu" className="flex flex-col gap-[5px] p-1">
              <span className={`block w-6 h-[2px] ${scrolled ? "bg-obsidian" : "bg-white"}`} />
              <span className={`block w-4 h-[2px] ${scrolled ? "bg-obsidian" : "bg-white"}`} />
              <span className={`block w-6 h-[2px] ${scrolled ? "bg-obsidian" : "bg-white"}`} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} links={NAV_LINKS} session={session} />
    </>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}