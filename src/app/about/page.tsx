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
              src="/console.png"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mb-24">
          <div className="relative aspect-[4/3] bg-white border border-[var(--color-titanium)]/20 overflow-hidden">
            <Image
              src="/brandstory.png"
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

        {/* Location & Contact */}
        <div className="bg-white border border-[var(--color-titanium)]/20 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-[var(--color-obsidian)] mb-4">
                Visit Our Store
              </h3>
              <p className="font-body text-sm text-[var(--color-obsidian)] opacity-85 leading-relaxed mb-4">
                Plot A 1956, Gulzar-e-Hijri Block 1/1<br />
                Metrovil Colony, Karachi, 75330<br />
                Pakistan
              </p>
              <p className="font-body text-sm text-[var(--color-obsidian)] opacity-85 leading-relaxed">
                <strong>Hours:</strong> Daily 3:00 PM – 11:00 PM<br />
                <strong>Phone:</strong> +92-300-0000000
              </p>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1234567890123!2d67.12345678901234!3d24.9260123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU1JzMzLjYiTiA2N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Game Station Location on Google Maps"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
