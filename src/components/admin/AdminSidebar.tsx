"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

interface AdminSidebarProps {
  userName?: string | null;
}

export default function AdminSidebar({ userName }: AdminSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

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

        {/* Mobile Horizontal Quick Pills */}
        <div className="px-4 pb-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-[var(--color-titanium)]/30 pt-2">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-1.5 text-[11px] font-body font-bold tracking-wider uppercase rounded-xs whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  active
                    ? "bg-[var(--color-volt)] text-white"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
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
                <span>↗</span> Back to Storefront
              </Link>

              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="w-full text-left text-xs font-body font-bold uppercase text-[var(--color-volt)] hover:underline py-1"
              >
                Sign Out ({userName || "Admin"})
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Sidebar (Fixed/Sticky on md: screens and up) */}
      <aside className="hidden md:flex w-64 bg-[var(--color-obsidian)] text-white shrink-0 flex-col justify-between p-6 border-r border-[var(--color-titanium)] h-screen sticky top-0">
        <div>
          {/* Logo */}
          <div className="pb-8 border-b border-[var(--color-titanium)]/50">
            <Link
              href="/admin"
              className="font-display text-xl font-bold tracking-[0.08em] text-[var(--color-platinum)] uppercase block"
            >
              Game Station
            </Link>
            <span className="text-[10px] font-body font-bold tracking-widest uppercase text-[var(--color-volt)] block mt-1">
              Admin Portal
            </span>
          </div>

          {/* Nav Links */}
          <nav className="mt-8 flex flex-col gap-2 font-body text-xs font-bold tracking-wider uppercase">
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
        </div>

        {/* Desktop Footer Actions */}
        <div className="pt-6 border-t border-[var(--color-titanium)]/50 flex flex-col gap-3">
          <Link
            href="/"
            className="text-xs font-body text-[var(--color-slate)] hover:text-white transition-colors flex items-center gap-2"
          >
            <span>↗</span> Back to Storefront
          </Link>

          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="w-full text-left text-xs font-body font-bold uppercase text-[var(--color-volt)] hover:underline py-1"
          >
            Sign Out ({userName || "Admin"})
          </button>
        </div>
      </aside>
    </>
  );
}
