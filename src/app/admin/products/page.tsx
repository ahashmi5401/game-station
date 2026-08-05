"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPKR } from "@/lib/currency";
import { CATEGORIES } from "@/lib/data/products";

interface ProductItem {
  _id: string;
  name: string;
  slug: string;
  category: string;
  platform: string;
  price: number;
  stock: number;
  featured: boolean;
  images: { url: string; publicId: string | null }[];
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Close delete modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && deleteId) {
        setDeleteId(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [deleteId]);

  async function fetchProducts() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (category !== "All") params.set("category", category);

      const res = await fetch(`/api/admin/products?${params.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setProducts(data.products || []);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [category]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchProducts();
  }

  async function handleToggleFeatured(id: string, currentStatus: boolean) {
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !currentStatus }),
      });

      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p._id === id ? { ...p, featured: !currentStatus } : p))
        );
      }
    } catch (err) {
      console.error("Failed to toggle featured status:", err);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/products/${deleteId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p._id !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      console.error("Failed to delete product:", err);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-volt)] block mb-1">
            Catalog Management
          </span>
          <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-[var(--color-obsidian)]">
            Products ({products.length})
          </h1>
        </div>

        <Link
          href="/admin/products/new"
          className="px-6 py-3 bg-[var(--color-volt)] text-white text-xs font-body font-bold uppercase tracking-wider hover:bg-[var(--color-obsidian)] transition-colors self-start md:self-auto"
        >
          + Add Product
        </Link>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 border border-[var(--color-titanium)]/20 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search products by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none w-full sm:w-64 focus:border-[var(--color-obsidian)]"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[var(--color-obsidian)] text-white text-xs font-body font-bold uppercase"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <label htmlFor="admin-category-filter" className="text-xs font-body font-bold uppercase text-[var(--color-slate)] shrink-0">
            Filter:
          </label>
          <select
            id="admin-category-filter"
            aria-label="Filter catalog by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 bg-[var(--color-platinum)] border border-[var(--color-titanium)]/30 text-xs font-body text-[var(--color-obsidian)] outline-none cursor-pointer uppercase font-bold"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table & Mobile Cards */}
      <div className="bg-white border border-[var(--color-titanium)]/20 shadow-xs">
        {loading ? (
          <div className="p-12 text-center text-xs font-body font-bold uppercase text-[var(--color-slate)]">
            Loading Catalog…
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center gap-3">
            <p className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)]">
              No products found.
            </p>
            <Link
              href="/admin/products/new"
              className="text-xs font-body font-bold uppercase text-[var(--color-volt)] underline"
            >
              Create your first product
            </Link>
          </div>
        ) : (
          <>
            {/* Mobile Cards (Visible on sm and smaller) */}
            <div className="block md:hidden divide-y divide-[var(--color-titanium)]/10">
              {products.map((item) => (
                <div key={item._id} className="p-4 flex flex-col gap-3 hover:bg-gray-50">
                  <div className="flex items-start gap-3">
                    <div className="relative w-16 h-16 bg-gray-100 border border-[var(--color-titanium)]/20 shrink-0 overflow-hidden rounded-xs">
                      {item.images && item.images[0] ? (
                        <Image
                          src={item.images[0].url}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[9px] text-gray-400">
                          No Img
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-[var(--color-obsidian)] line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-100 text-gray-700 uppercase">
                          {item.category}
                        </span>
                        <span className="text-[10px] text-[var(--color-slate)]">
                          {item.platform}
                        </span>
                      </div>
                      <span className="font-bold text-sm text-[var(--color-obsidian)] block mt-1">
                        {formatPKR(item.price)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 text-[9px] font-bold uppercase ${
                          item.stock < 5
                            ? "bg-red-100 text-red-700"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {item.stock} in stock
                      </span>

                      <button
                        onClick={() => handleToggleFeatured(item._id, item.featured)}
                        className={`px-2 py-0.5 text-[9px] font-bold uppercase transition-colors ${
                          item.featured
                            ? "bg-[var(--color-volt)] text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {item.featured ? "★ Featured" : "☆ No"}
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/products/${item._id}/edit`}
                        className="text-xs font-bold text-[var(--color-obsidian)] hover:text-[var(--color-volt)] underline"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteId(item._id)}
                        className="text-xs font-bold text-red-600 hover:text-red-800 underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (Hidden on mobile, visible on md and up) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--color-titanium)]/20 bg-[var(--color-platinum)]/50 text-[11px] font-body font-bold uppercase tracking-wider text-[var(--color-slate)]">
                    <th className="py-3.5 px-4">Item</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Platform</th>
                    <th className="py-3.5 px-4 text-right">Price</th>
                    <th className="py-3.5 px-4 text-center">Stock</th>
                    <th className="py-3.5 px-4 text-center">Featured</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-titanium)]/10 text-xs font-body">
                  {products.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                      {/* Thumbnail & Name */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 bg-gray-100 border border-[var(--color-titanium)]/20 shrink-0 overflow-hidden">
                            {item.images && item.images[0] ? (
                              <Image
                                src={item.images[0].url}
                                alt={item.name}
                                fill
                                className="object-cover"
                                sizes="48px"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[9px] text-gray-400">
                                No Img
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-[var(--color-obsidian)] block truncate max-w-xs">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-[var(--color-slate)] block font-mono">
                              {item.slug}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 font-bold text-[var(--color-obsidian)] whitespace-nowrap">
                        {item.category}
                      </td>

                      {/* Platform */}
                      <td className="py-3.5 px-4 text-[var(--color-slate)] whitespace-nowrap">
                        {item.platform}
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4 text-right font-bold text-[var(--color-obsidian)] whitespace-nowrap">
                        {formatPKR(item.price)}
                      </td>

                      {/* Stock */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                            item.stock < 5
                              ? "bg-red-100 text-red-700"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {item.stock} in stock
                        </span>
                      </td>

                      {/* Featured */}
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={() => handleToggleFeatured(item._id, item.featured)}
                          className={`px-2.5 py-1 text-[10px] font-bold uppercase transition-colors ${
                            item.featured
                              ? "bg-[var(--color-volt)] text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          }`}
                        >
                          {item.featured ? "★ Featured" : "☆ No"}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-3">
                          <Link
                            href={`/admin/products/${item._id}/edit`}
                            className="text-xs font-bold text-[var(--color-obsidian)] hover:text-[var(--color-volt)] underline"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => setDeleteId(item._id)}
                            className="text-xs font-bold text-red-600 hover:text-red-800 underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Confirmation Dialog Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-[var(--color-titanium)]/30 p-6 max-w-sm w-full shadow-2xl flex flex-col gap-4">
            <h3 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)]">
              Confirm Deletion
            </h3>
            <p className="font-body text-xs text-[var(--color-slate)]">
              Are you sure you want to delete this product? This action will also delete any associated Cloudinary images and cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                disabled={deleting}
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border text-xs font-body font-bold uppercase hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                disabled={deleting}
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white text-xs font-body font-bold uppercase hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting…" : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
