import Image from "next/image";
import Link from "next/link";

export default function BrandStory() {
  return (
    <section className="bg-[var(--color-obsidian)] text-white">
      {/* Split Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left — Image */}
        <div className="relative h-[280px] sm:h-[320px] md:h-[460px] overflow-hidden">
          <Image
            src="/brandstory.png"
            alt="Game Station Hardware Inspection & Testing Lab"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Cinematic Overlay */}
          <div className="absolute inset-0 bg-[var(--color-obsidian)]/35" />

          {/* Subtle Red Accent */}
          <div className="absolute left-0 bottom-0 h-1 w-24 bg-[var(--color-volt)]" />
        </div>

        {/* Right — Content */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-12 md:py-16">
          <span className="mb-4 text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-volt)]">
            The Game Station Standard
          </span>

          <h2 className="mb-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-white uppercase">
            Tested, Cleaned,
            <br />
            &amp; Certified.
          </h2>

          {/* Accent Line */}
          <div className="mb-6 h-[2px] w-12 bg-[var(--color-volt)]" />

          <p className="mb-8 max-w-[440px] font-body text-sm leading-relaxed text-[var(--color-platinum)] opacity-80 md:text-base">
            Every pre-owned console and retro system undergoes our 48-hour
            thermal burn-in test, optical drive laser calibration, and full
            internal dust removal.
          </p>

          {/* CTA */}
          <Link
            href="/about"
            className="group inline-flex w-fit items-center gap-3 text-xs font-body font-bold tracking-[0.2em] uppercase text-white"
          >
            <span className="relative">
              Learn About Our Hardware Lab
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-white transition-transform duration-300 group-hover:scale-x-0" />
            </span>

            <span className="block h-px w-6 bg-[var(--color-volt)] transition-all duration-300 group-hover:w-10" />
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 border-t border-[var(--color-titanium)] md:grid-cols-3">
        {[
          {
            value: "48-HR",
            label: "Thermal Stress Testing",
          },
          {
            value: "100%",
            label: "Original Discs & Media",
          },
          {
            value: "24-HR",
            label: "Insured Dispatch",
          },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center py-8 md:py-9 ${
              index !== 2
                ? "border-r border-[var(--color-titanium)]"
                : ""
            } ${index === 2 ? "col-span-2 md:col-span-1" : ""}`}
          >
            <span className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--color-volt)] md:text-4xl">
              {stat.value}
            </span>

            <span className="mt-2 text-center font-body text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--color-slate)]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}