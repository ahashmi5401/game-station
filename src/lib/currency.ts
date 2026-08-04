const DEFAULT_RATE = Number(process.env.NEXT_PUBLIC_USD_TO_PKR) || 285;

export function usdToPkr(usd: number, rate = DEFAULT_RATE) {
  return Math.round(usd * rate);
}

export function formatPKR(amount: number) {
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(Math.round(amount));
}

export function formatPkrFromUsd(usd: number, rate = DEFAULT_RATE) {
  const pkr = usdToPkr(usd, rate);
  return formatPKR(pkr);
}

export default formatPKR;
