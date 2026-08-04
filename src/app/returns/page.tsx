export default function ReturnsPage() {
  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[800px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <h1 className="font-display text-4xl md:text-6xl italic text-[var(--color-void)] mb-6">
          Returns & Exchanges
        </h1>
        <div className="font-body text-sm text-[var(--color-void)] opacity-80 leading-relaxed space-y-6">
          <p>
            We want you to be completely satisfied with your ARKIVE acquisition. If for any reason a piece does not meet your expectations, we offer complimentary domestic returns within 30 days of delivery.
          </p>
          <h2 className="font-display text-2xl italic text-[var(--color-void)] pt-4">Return Conditions</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Items must be unworn, unwashed, and unaltered.</li>
            <li>Original security tags and labels must remain intact.</li>
            <li>Footwear must be tried on carpeted surfaces and returned in original condition.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
