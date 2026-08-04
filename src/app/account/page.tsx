"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function AccountPage() {
  const { data: session } = useSession();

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
          {/* Order history */}
          <div>
            <h2 className="font-display text-2xl italic text-[var(--color-void)] mb-6">
              Order History
            </h2>
            <div className="border border-[var(--color-ash)] p-8 text-center bg-white bg-opacity-40">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
