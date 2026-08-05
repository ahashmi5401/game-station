"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AdminSidebarProps {
  userName?: string | null;
}

export default function AdminSidebar({ userName }: AdminSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: "📊" },
    { label: "Products", href: "/admin/products", icon: "🎮" },
    { label: "Add Product", href: "/admin/products/new", icon: "➕" },
  ];

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Top Navigation Bar */}
      <div className="md:hidden bg-[var(--color-obsidian)] text-white border-b border-[var(--color-titanium)]/50 sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="font-display text-base font-bold tracking-wider uppercase text-[var(--color-platinum)]">
              Game Station
            </span>
            <span className="text-[9px] font-body font-bold tracking-widest uppercase bg-[var(--color-volt)] text-white px-1.5 py-0.5 rounded-xs">
              Admin
            </span>
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white hover:text-[var(--color-volt)] transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Collapsible Full Menu Drawer */}
        {mobileOpen && (
          <div className="px-4 py-4 bg-[var(--color-obsidian)] border-t border-[var(--color-titanium)]/40 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-1 font-body text-xs font-bold tracking-wider uppercase">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-none transition-colors flex items-center gap-3 ${
                      active
                        ? "bg-[var(--color-volt)] text-white"
                        : "text-[var(--color-platinum)] opacity-80 hover:opacity-100 hover:bg-[var(--color-cobalt)]"
                    }`}
                  >
                    <span>{item.icon}</span> {item.label}
                  </Link>
                );
              })}
              <div className="px-4 py-3 rounded-none flex items-center gap-3 text-[var(--color-slate)] opacity-50 cursor-not-allowed">
                <span>📦</span> Orders (Soon)
              </div>
            </nav>

            <div className="pt-4 border-t border-[var(--color-titanium)]/40 flex flex-col gap-3">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="text-xs font-body text-[var(--color-slate)] hover:text-white transition-colors flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Storefront
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[var(--color-obsidian)] text-white border-r border-[var(--color-titanium)]/50 h-screen sticky top-0">
        {/* Logo */}
        <div className="p-6 border-b border-[var(--color-titanium)]/50">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="font-display text-lg font-bold tracking-wider uppercase text-[var(--color-platinum)]">
              Game Station
            </span>
            <span className="text-[10px] font-body font-bold tracking-widest uppercase bg-[var(--color-volt)] text-white px-2 py-0.5 rounded-xs">
              Admin
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1 font-body text-xs font-bold tracking-wider uppercase">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-3 rounded-none transition-colors flex items-center gap-3 ${
                  active
                    ? "bg-[var(--color-volt)] text-white"
                    : "text-[var(--color-platinum)] opacity-80 hover:opacity-100 hover:bg-[var(--color-cobalt)]"
                }`}
              >
                <span>{item.icon}</span> {item.label}
              </Link>
            );
          })}
          <div className="px-4 py-3 rounded-none flex items-center gap-3 text-[var(--color-slate)] opacity-50 cursor-not-allowed">
            <span>📦</span> Orders (Soon)
          </div>
        </nav>

        {/* User Info & Back */}
        <div className="p-4 border-t border-[var(--color-titanium)]/50">
          {userName && (
            <div className="mb-4 px-4 py-2 bg-[var(--color-cobalt)]/30 rounded text-xs">
              <span className="text-[var(--color-slate)] block mb-1">Logged in as</span>
              <span className="text-[var(--color-platinum)] font-medium">{userName}</span>
            </div>
          )}
          <Link
            href="/"
            className="text-xs font-body text-[var(--color-slate)] hover:text-white transition-colors flex items-center gap-2 px-4 py-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to Storefront
          </Link>
        </div>
      </aside>
    </>
  );
}