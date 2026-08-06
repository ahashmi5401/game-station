const TICKER_ITEMS = [
  "PS5 SLIM DISC EDITION IN STOCK",
  "XBOX SERIES X 1TB",
  "NINTENDO SWITCH OLED",
  "DUALSENSE EDGE PRO CONTROLLER",
  "RESTORED RETRO GAME BOY COLOR",
  "15-DAY CHECKING WARRANTY ON ALL CONSOLES",
  "PS5 SLIM DISC EDITION IN STOCK",
  "XBOX SERIES X 1TB",
  "NINTENDO SWITCH OLED",
  "DUALSENSE EDGE PRO CONTROLLER",
  "RESTORED RETRO GAME BOY COLOR",
  "15-DAY CHECKING WARRANTY ON ALL CONSOLES",
];

export default function MarqueeTicker() {
  return (
    <div
      className="w-full bg-[var(--color-volt)] py-3.5 overflow-hidden border-y border-[var(--color-volt)]"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {TICKER_ITEMS.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 pr-6">
            <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-white whitespace-nowrap">
              {item}
            </span>
            <span className="text-white opacity-60">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
