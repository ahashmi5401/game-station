import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen pt-[64px] md:pt-[76px] grid grid-cols-1 md:grid-cols-2">
      {/* Left — brand panel */}
      <div className="hidden md:flex relative flex-col justify-between bg-[var(--color-void)] px-14 py-12 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1542751110-97427bbecf20?w=900&q=80"
            alt="Gaming setup with controller and neon lighting"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-void)] via-[var(--color-void)]/80 to-[var(--color-abyss)]/80" />
        </div>
        {/* Content */}
        <div className="relative z-10">
          <Link href="/" className="font-display text-2xl tracking-[0.08em] text-[var(--color-dust)] uppercase">
            Game Station
          </Link>
        </div>
        <div className="relative z-10">
          <p className="font-display text-4xl italic text-[var(--color-dust)] leading-[1.1] mb-4">
            &ldquo;Built for
            <br />
            every match.&rdquo;
          </p>
          <p className="text-xs font-body tracking-widest uppercase text-[var(--color-dust)] opacity-40">
            Next-Gen Collection
          </p>
        </div>
        <div className="relative z-10 flex flex-col gap-3">
          {["Latest console drops.", "Pro-grade gear only.", "Play harder, rank faster."].map((point) => (
            <div key={point} className="flex items-center gap-3">
              <span className="w-5 h-px bg-[var(--color-cinnabar)]" />
              <span className="text-xs font-body text-[var(--color-dust)] opacity-60 tracking-wide">{point}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex flex-col justify-center bg-[var(--color-dust)] px-8 sm:px-14 py-12">
        {/* Mobile logo */}
        <Link href="/" className="md:hidden font-display text-xl tracking-[0.08em] text-[var(--color-void)] uppercase mb-10">
          Game Station
        </Link>
        {children}
      </div>
    </div>
  );
}
