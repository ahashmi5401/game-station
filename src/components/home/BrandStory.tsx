import Image from "next/image";
import Link from "next/link";

export default function BrandStory() {
  return (
    <section className="bg-[var(--color-obsidian)] text-white">
      {/* Split layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[560px] md:min-h-[640px]">
        {/* Left — image */}
        <div className="relative h-[340px] md:h-auto overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&auto=format&fit=crop&q=80"
            alt="Game Station Hardware Inspection & Testing Lab"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-[var(--color-obsidian)] opacity-40" />
        </div>

        {/* Right — text */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-14 md:py-20">
          <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-volt)] mb-4">
            The Game Station Standard
          </span>

          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] text-white uppercase mb-6">
            Tested, Cleaned,
            <br />
            &amp; Certified.
          </h2>

          <div className="w-12 h-1 bg-[var(--color-volt)] mb-6" />

          <p className="font-body text-sm md:text-base text-[var(--color-platinum)] opacity-80 leading-relaxed max-w-[420px] mb-8">
            Every pre-owned console and retro system undergoes our 48-hour thermal burn-in test, optical drive laser calibration, and full internal dust removal. We stand behind every unit with an official 1-Year Game Station Warranty.
          </p>

          <Link
            href="/about"
            className="inline-flex items-center gap-3 text-xs font-body font-bold tracking-[0.2em] uppercase text-white group"
          >
            <span className="hover-underline">Learn About Our Hardware Lab</span>
            <span className="block w-6 h-px bg-[var(--color-volt)] group-hover:w-10 transition-all duration-300" />
          </Link>
        </div>
      </div>

      {/* Stats row */}
      <div className="border-t border-[var(--color-titanium)] grid grid-cols-2 md:grid-cols-4">
        {[
          { value: "48-HR", label: "Thermal Stress Testing" },
          { value: "100%", label: "Original Discs & Media" },
          { value: "1-YEAR", label: "Full Hardware Warranty" },
          { value: "24-HR", label: "Insured Dispatch" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center py-10 border-r border-[var(--color-titanium)] last:border-r-0 md:[&:nth-child(2)]:border-r"
          >
            <span className="font-display text-2xl md:text-4xl font-bold uppercase text-[var(--color-volt)]">
              {stat.value}
            </span>
            <span className="font-body text-[10px] font-bold tracking-widest uppercase text-[var(--color-slate)] mt-2">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
