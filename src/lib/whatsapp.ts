import { CartItem } from "@/hooks/useCart";
import { formatPKR } from "./currency";

export function getWhatsAppNumber(): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923000000000";
  return number.replace(/\D/g, "");
}

export function generateWhatsAppMessage(items: CartItem[], total: number): string {
  const itemLines = items
    .map((item) => {
      const lineTotal = item.price * item.quantity;
      return `${item.quantity}x ${item.name} — ${formatPKR(lineTotal)}`;
    })
    .join("\n");

  return `Hi Game Station! I'd like to order:\n\n${itemLines}\n\nSubtotal: ${formatPKR(
    total
  )}\n\nPlease confirm availability and next steps.`;
}

export function buildWhatsAppCheckoutUrl(items: CartItem[], total: number): string {
  const phone = getWhatsAppNumber();
  const message = generateWhatsAppMessage(items, total);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
