import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen pt-[64px] md:pt-[76px] grid grid-cols-1 md:grid-cols-2">

      {/* Left Panel */}
      <div className="hidden md:block relative overflow-hidden">

        {/* Background Image */}
        <Image
          src="/auth.png"
          alt="Gaming Background"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between px-14 py-14">

          {/* Top */}
          <div>
            <Link
              href="/"
              className="font-display text-xl uppercase tracking-[0.35em] text-white/80"
            >
              Premium Gaming Store
            </Link>
          </div>

          {/* Center */}
          <div>
            <h1 className="font-display italic text-[36px] leading-[0.95] text-white">
              Play.
              <br />
              Compete.
              <br />
              Conquer.
            </h1>

            <p className="mt-8 text-sm uppercase tracking-[0.45em] text-white/60">
              Next-Gen Collection
            </p>
          </div>

          {/* Bottom */}
          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-red-500"></span>
              <span className="text-sm text-white/80 tracking-wide">
                PS5 • Xbox • Nintendo
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-red-500"></span>
              <span className="text-sm text-white/80 tracking-wide">
                Official Gaming Accessories
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-red-500"></span>
              <span className="text-sm text-white/80 tracking-wide">
                Fast Delivery & Secure Checkout
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Right Panel */}
      <div className="flex flex-col justify-center bg-[var(--color-dust)] px-8 sm:px-14 py-12">

        {/* Mobile Logo */}
        <Link
          href="/"
          className="mb-10 md:hidden font-display text-2xl uppercase tracking-[0.1em] text-[var(--color-void)]"
        >
          Game Station
        </Link>

        {children}

      </div>

    </div>
  );
}