export default function SizingPage() {
  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[900px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <h1 className="font-display text-4xl md:text-6xl italic text-[var(--color-void)] mb-6">
          Sizing Guide
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] mb-10">
          All measurements are provided in inches. For specific fit advice on any item, please contact Client Care.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-void)] text-xs uppercase tracking-widest">
                <th className="py-3">Size</th>
                <th className="py-3">Chest</th>
                <th className="py-3">Waist</th>
                <th className="py-3">Hips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-ash)]">
              {[
                { size: "XS", chest: '34-36"', waist: '28-30"', hips: '35-37"' },
                { size: "S", chest: '36-38"', waist: '30-32"', hips: '37-39"' },
                { size: "M", chest: '38-40"', waist: '32-34"', hips: '39-41"' },
                { size: "L", chest: '40-42"', waist: '34-36"', hips: '41-43"' },
                { size: "XL", chest: '42-44"', waist: '36-38"', hips: '43-45"' },
              ].map((row) => (
                <tr key={row.size}>
                  <td className="py-4 font-medium text-[var(--color-void)]">{row.size}</td>
                  <td className="py-4 text-[var(--color-umber)]">{row.chest}</td>
                  <td className="py-4 text-[var(--color-umber)]">{row.waist}</td>
                  <td className="py-4 text-[var(--color-umber)]">{row.hips}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
