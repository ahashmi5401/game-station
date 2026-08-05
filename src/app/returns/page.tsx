export default function ReturnsPage() {
  return (
    <div className="bg-[var(--color-platinum)] min-h-screen pt-[84px] md:pt-[96px]">
      <div className="max-w-[900px] mx-auto px-5 md:px-10 py-12 md:py-20">
        <span className="text-xs font-body font-bold tracking-[0.2em] uppercase text-[var(--color-volt)] block mb-2">
          Game Station Guarantee
        </span>
        <h1 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-[var(--color-obsidian)] mb-8">
          Shipping & Return Policy
        </h1>

        <div className="bg-white border border-[var(--color-titanium)]/20 p-6 md:p-10 shadow-xs flex flex-col gap-8">
          {/* Main Policy Highlight */}
          <div className="bg-[var(--color-platinum)] p-6 border-l-4 border-[var(--color-volt)]">
            <h2 className="font-display text-xl font-bold uppercase text-[var(--color-obsidian)] mb-2">
              🛡️ 15-Day Checking Warranty
            </h2>
            <p className="font-body text-sm text-[var(--color-slate)] leading-relaxed">
              Hum apne tamam products aur hardware par <strong>15 din ki checking warranty</strong> provide karte hain. Agar use karne ke dauran product ya hardware mein koi bhi technical issue ya masla aata hai, toh hum aapko easy replacement aur return policy offer karte hain.
            </p>
          </div>

          {/* Details Section */}
          <div className="flex flex-col gap-6 font-body text-sm text-[var(--color-obsidian)]">
            <div>
              <h3 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)] mb-3">
                Return Rules &amp; Conditions
              </h3>
              <ul className="flex flex-col gap-2.5 text-xs md:text-sm text-[var(--color-slate)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] font-bold">✓</span>
                  <span><strong>15 Days Time Frame:</strong> Warranty claim product receive hone ke 15 din tak valid hai.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] font-bold">✓</span>
                  <span><strong>Original Items &amp; Accessories:</strong> Product ke saath aane wale tamaam original cables, controllers, aur packaging ka hona zaroori hai.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] font-bold">✓</span>
                  <span><strong>Security Seal:</strong> Product ki security warranty seal untampered honi chahiye.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-volt)] font-bold">✓</span>
                  <span><strong>Physical Damage:</strong> Physical damage, water damage ya mis-handling warranty mein cover nahi hogi.</span>
                </li>
              </ul>
            </div>

            <div className="h-px bg-[var(--color-titanium)]/20" />

            {/* Claiming Process */}
            <div>
              <h3 className="font-display text-lg font-bold uppercase text-[var(--color-obsidian)] mb-3">
                How to Claim Return / Warranty?
              </h3>
              <p className="text-xs md:text-sm text-[var(--color-slate)] leading-relaxed">
                Agar aapke product mein koi issue aaye, toh direct hamari Customer Support team se contact karein:
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="px-6 py-3 bg-[var(--color-volt)] text-white text-xs font-body font-bold uppercase tracking-wider hover:bg-[var(--color-obsidian)] transition-colors"
                >
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
