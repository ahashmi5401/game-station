"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";

export default function AccountPage() {
  const { data: session } = useSession();
  const { wishlistCount } = useWishlist();

  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[1000px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex items-baseline justify-between border-b border-[var(--color-ash)] pb-8 mb-12">
          <div>
            <span className="text-xs font-body tracking-[0.2em] uppercase text-[var(--color-cinnabar)] block mb-2">
              Customer Account
            </span>
            <h1 className="font-display text-4xl md:text-5xl italic text-[var(--color-void)]">
              Welcome, {session?.user?.name || "Client"}
            </h1>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)] hover:text-[var(--color-cinnabar)] transition-colors"
          >
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-12">
          <div className="flex flex-col gap-10">
            {/* Wishlist Link Box */}
            <div className="border border-[var(--color-ash)] p-6 bg-white flex items-center justify-between shadow-xs">
              <div>
                <h3 className="font-display text-xl italic text-[var(--color-void)]">
                  My Wishlist &amp; Stock Alerts
                </h3>
                <p className="font-body text-xs text-[var(--color-umber)] mt-1">
                  View your saved hardware and manage back-in-stock notifications.
                </p>
              </div>
              <Link
                href="/account/wishlist"
                className="px-5 py-3 bg-[var(--color-cinnabar)] text-white text-xs font-body font-bold tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <span>Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="px-1.5 py-0.5 bg-white text-[var(--color-cinnabar)] rounded-full text-[10px] font-bold">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Order history */}
            <div>
              <h2 className="font-display text-2xl italic text-[var(--color-void)] mb-6">
                Order History
              </h2>
              <div className="border border-[var(--color-ash)] p-8 text-center bg-white/40">
                <p className="font-body text-sm text-[var(--color-umber)] mb-4">
                  You haven&apos;t placed any orders yet.
                </p>
                <Link
                  href="/products"
                  className="inline-block px-6 py-3 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase"
                >
                  Explore Collection
                </Link>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-[var(--color-void)] text-[var(--color-dust)] p-6 h-fit">
            <h3 className="font-display text-xl italic mb-4">Account Details</h3>
            <div className="flex flex-col gap-3 text-sm font-body opacity-80">
              <div>
                <span className="text-xs text-[var(--color-umber)] uppercase block">Name</span>
                {session?.user?.name || "N/A"}
              </div>
              <div>
                <span className="text-xs text-[var(--color-umber)] uppercase block">Email</span>
                {session?.user?.email || "N/A"}
              </div>
              <div>
                <span className="text-xs text-[var(--color-umber)] uppercase block">Role</span>
                <span className="capitalize">{session?.user?.role || "customer"}</span>
              </div>
              <div className="pt-2 border-t border-gray-800 mt-1">
                <Link
                  href="/account/wishlist"
                  className="text-xs text-[var(--color-cinnabar)] hover:underline font-bold tracking-wider uppercase block"
                >
                  View Saved Wishlist →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
