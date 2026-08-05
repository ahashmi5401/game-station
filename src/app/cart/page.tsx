"use client";

import { useCart } from "@/hooks/useCart";
import { formatPKR } from "@/lib/currency";
import { buildWhatsAppCheckoutUrl } from "@/lib/whatsapp";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();
  const subtotal = totalPrice();
  const shipping = subtotal > 15000 ? 0 : 500;
  const total = subtotal + shipping;
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);
    const url = buildWhatsAppCheckoutUrl(items, subtotal);

    try {
      const win = window.open(url, "_blank");
      if (!win || win.closed || typeof win.closed === "undefined") {
        setFallbackUrl(url);
      } else {
        setFallbackUrl(null);
      }
    } catch {
      setFallbackUrl(url);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px] flex flex-col items-center justify-center gap-6 px-5 text-center">
        <h1 className="font-display text-4xl italic text-[var(--color-void)]">
          Your cart is empty.
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] max-w-[300px]">
          No items added yet. Browse the collection to upgrade your setup.
        </p>
        <Link
          href="/products"
          className="mt-2 px-8 py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-10 md:py-14">
        <h1 className="font-display text-4xl md:text-5xl italic text-[var(--color-void)] mb-10">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 md:gap-16">
          {/* Items */}
          <div>
            <div className="hidden md:grid grid-cols-[1fr_120px_120px_40px] gap-4 pb-3 border-b border-[var(--color-ash)] text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Price</span>
              <span />
            </div>

            <ul className="divide-y divide-[var(--color-ash)]">
              {items.map((item) => (
                <li key={item.id} className="py-6 grid grid-cols-[80px_1fr] md:grid-cols-[80px_1fr_120px_120px_40px] gap-4 md:gap-4 items-start md:items-center">
                  <div className="relative w-20 h-24 bg-[var(--color-ash)] overflow-hidden shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                  </div>

                  <div className="flex flex-col gap-1 min-w-0">
                    <p className="font-body text-sm font-medium text-[var(--color-void)]">
                      {item.name}
                    </p>
                    <p className="text-xs font-body text-[var(--color-umber)]">
                      {item.condition}{item.edition ? ` · ${item.edition}` : ""}
                    </p>
                    {/* Mobile price */}
                    <p className="md:hidden font-body text-sm font-medium text-[var(--color-void)] mt-1">
                      {formatPKR(item.price * item.quantity)}
                    </p>
                    {/* Mobile quantity */}
                    <div className="flex items-center gap-2 mt-2 md:hidden">
                      <div className="flex items-center border border-[var(--color-ash)]">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-sm">−</button>
                        <span className="px-3 py-1 text-sm font-body">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-sm">+</button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-xs font-body text-[var(--color-umber)] underline">
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Desktop quantity */}
                  <div className="hidden md:flex items-center justify-center border border-[var(--color-ash)]">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-2 text-sm hover:text-[var(--color-cinnabar)] transition-colors">−</button>
                    <span className="px-3 py-2 text-sm font-body min-w-[32px] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-2 text-sm hover:text-[var(--color-cinnabar)] transition-colors">+</button>
                  </div>

                  {/* Desktop price */}
                  <div className="hidden md:block text-right">
                    <p className="font-body text-sm font-medium text-[var(--color-void)]">
                      {formatPKR(item.price * item.quantity)}
                    </p>
                  </div>

                  {/* Remove */}
                  <div className="hidden md:flex justify-end">
                    <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="text-[var(--color-umber)] hover:text-[var(--color-cinnabar)] transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <button onClick={clearCart} className="mt-4 text-xs font-body tracking-widest uppercase text-[var(--color-umber)] hover:text-[var(--color-cinnabar)] transition-colors">
              Clear cart
            </button>
          </div>

          {/* Order summary */}
          <div className="cart-summary-bg p-8 h-fit">
            <h2 className="font-display text-2xl italic text-[var(--color-dust)] mb-6">
              Order Summary
            </h2>
            <div className="flex flex-col gap-4 text-sm font-body">
              <div className="flex justify-between text-[var(--color-dust)] opacity-70">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[var(--color-dust)] opacity-70">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPKR(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-[var(--color-dust)] opacity-40">
                  Free shipping on orders over {formatPKR(15000)}
                </p>
              )}
              <div className="h-px bg-white/10 my-2" />
              <div className="flex justify-between text-[var(--color-dust)] font-medium text-base">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={items.length === 0 || isCheckingOut}
              className="w-full py-4 mt-8 bg-[var(--color-cinnabar)] text-white text-xs font-body tracking-widest uppercase text-center hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isCheckingOut ? (
                <>
                  <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" strokeOpacity="1" />
                  </svg>
                  Preparing Order…
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  Order via WhatsApp
                </>
              )}
            </button>
            {fallbackUrl && (
              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded text-xs text-amber-200 text-center">
                Popup window blocked by browser.{" "}
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-white"
                >
                  Click here to open WhatsApp
                </a>
              </div>
            )}
            <Link href="/products" className="block text-center mt-4 text-xs font-body text-[var(--color-dust)] opacity-50 hover:opacity-80 transition-opacity">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
