export default function ReturnsPage() {
  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[800px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <h1 className="font-display text-4xl md:text-6xl italic text-[var(--color-void)] mb-6">
          Returns & Hardware Warranty
        </h1>
        <div className="font-body text-sm text-[var(--color-void)] opacity-80 leading-relaxed space-y-6">
          <p>
            We want you to be completely confident in your Game Station hardware purchase. If for any reason your hardware or console does not meet expectations or experiences technical issues, we offer a 7-day testing and return window upon delivery.
          </p>
          <h2 className="font-display text-2xl italic text-[var(--color-void)] pt-4">Return Conditions</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Consoles and hardware must include all original accessories, controllers, cables, and power units.</li>
            <li>Original security warranty seals and serial numbers must remain untampered and intact.</li>
            <li>Physical game discs and cartridges must be free of deep scratches or thermal damage.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
