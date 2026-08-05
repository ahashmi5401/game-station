"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";

interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  featuredCount: number;
  totalOrders: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/admin/stats");
        const data = await res.json();
        if (res.ok) {
          setStats(data);
        }
      } catch (err) {
        console.error("Failed to load dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-volt)] block mb-1">
            Overview
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight text-[var(--color-obsidian)]">
            Admin Dashboard
          </h1>
          <p className="font-body text-xs text-[var(--color-slate)] mt-1 font-medium">
            Manage hardware catalog, inventory stock, and storefront features.
          </p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)] hover:text-[var(--color-volt)] transition-colors flex items-center gap-2 px-4 py-2 border border-[var(--color-titanium)]/30 hover:border-[var(--color-volt)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sign Out
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Products */}
        <div className="bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs flex flex-col gap-2">
          <span className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Total Hardware
          </span>
          <span className="font-display text-3xl font-bold text-[var(--color-obsidian)]">
            {loading ? "…" : stats?.totalProducts ?? 0}
          </span>
          <Link
            href="/admin/products"
            className="text-[11px] font-body font-bold uppercase text-[var(--color-volt)] hover:underline mt-2 inline-block"
          >
            View all products →
          </Link>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs flex flex-col gap-2">
          <span className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Low Stock Alerts (&lt;5)
          </span>
          <span className="font-display text-3xl font-bold text-[var(--color-volt)]">
            {loading ? "…" : stats?.lowStockCount ?? 0}
          </span>
          <span className="text-[11px] font-body text-[var(--color-slate)] mt-2">
            Items requiring restock
          </span>
        </div>

        {/* Featured Products */}
        <div className="bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs flex flex-col gap-2">
          <span className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Featured Items
          </span>
          <span className="font-display text-3xl font-bold text-[var(--color-obsidian)]">
            {loading ? "…" : stats?.featuredCount ?? 0}
          </span>
          <span className="text-[11px] font-body text-[var(--color-slate)] mt-2">
            Displayed on Homepage
          </span>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs flex flex-col gap-2">
          <span className="text-xs font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
            Total Orders
          </span>
          <span className="font-display text-3xl font-bold text-[var(--color-slate)] opacity-50">
            —
          </span>
          <span className="text-[11px] font-body text-[var(--color-slate)] mt-2">
            WhatsApp checkout active
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 border border-[var(--color-titanium)]/20 shadow-xs flex flex-col gap-4">
        <h2 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)]">
          Quick Management
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link
            href="/admin/products/new"
            className="w-full sm:w-auto text-center px-6 py-3 bg-[var(--color-volt)] text-white text-xs font-body font-bold uppercase tracking-wider hover:bg-[var(--color-obsidian)] transition-colors"
          >
            + Create New Product
          </Link>
          <Link
            href="/admin/products"
            className="w-full sm:w-auto text-center px-6 py-3 border border-[var(--color-titanium)]/30 text-[var(--color-obsidian)] text-xs font-body font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors"
          >
            Manage Product Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
