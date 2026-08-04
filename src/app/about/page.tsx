import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-platinum)] min-h-screen pt-[76px]">
      {/* Header */}
      <div className="border-b border-[var(--color-titanium)]/20 bg-white w-full">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 md:py-24 text-center">
          <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-volt)] mb-4 block">
            Hardware Lab &amp; Mission
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase text-[var(--color-obsidian)] max-w-[900px] mx-auto leading-tight">
            Next-Gen Performance. Preserving Gaming History.
          </h1>
        </div>
      </div>

      {/* Content grid */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mb-24">
          <div className="relative aspect-[4/3] bg-white border border-[var(--color-titanium)]/20 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=900&auto=format&fit=crop&q=80"
              alt="Game Station Hardware Inspection"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
              01 — Next-Gen Hardware
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-[var(--color-obsidian)]">
              Sealed Consoles &amp; Original Physical Media.
            </h2>
            <p className="font-body text-sm md:text-base text-[var(--color-obsidian)] opacity-85 leading-relaxed">
              At Game Station, we supply original sealed PlayStation 5, Xbox Series X, and Nintendo Switch consoles, controllers, and physical Blu-ray discs. Every hardware package comes with official manufacturer support plus our Game Station Guarantee.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mb-24 md:flex-row-reverse">
          <div className="relative aspect-[4/3] bg-white border border-[var(--color-titanium)]/20 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&auto=format&fit=crop&q=80"
              alt="Retro Restoration Lab"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-slate)]">
              02 — Restored Retro Classics
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-[var(--color-obsidian)]">
              48-Hour Burn-In Testing &amp; Laser Recapping.
            </h2>
            <p className="font-body text-sm md:text-base text-[var(--color-obsidian)] opacity-85 leading-relaxed">
              Our technicians disassemble, ultrasonic wash, and recap classic systems (PS1, PS2, Game Boy, GameCube). Every retro console undergoes 48 hours of thermal stress testing before receiving certified approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
