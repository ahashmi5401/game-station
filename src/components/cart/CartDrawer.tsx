"use client";

import { useCart } from "@/hooks/useCart";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPKR } from "@/lib/currency";
import { buildWhatsAppCheckoutUrl } from "@/lib/whatsapp";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } =
    useCart();
  const total = totalPrice();
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, closeCart]);

  const handleCheckout = () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);
    
    // Small delay to show loading state
    setTimeout(() => {
      const url = buildWhatsAppCheckoutUrl(items, total);

      try {
        const win = window.open(url, "_blank");
        if (!win || win.closed || typeof win.closed === "undefined") {
          setFallbackUrl(url);
        } else {
          setFallbackUrl(null);
          closeCart();
        }
      } catch {
        setFallbackUrl(url);
      } finally {
        setIsCheckingOut(false);
      }
    }, 500);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[80] bg-obsidian/50 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 bottom-0 z-[90] w-full max-w-[420px] bg-platinum flex flex-col transition-transform duration-300 ease-[var(--ease-out-expo)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-ash)]">
          <div>
            <span className="font-display text-xl italic text-[var(--color-void)]">
              Your Cart
            </span>
            <span className="ml-2 text-sm font-body text-[var(--color-umber)]">
              ({items.length} {items.length === 1 ? "item" : "items"})
            </span>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="w-9 h-9 flex items-center justify-center text-[var(--color-void)] hover:text-[var(--color-cinnabar)] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 px-8 text-center">
              <div className="w-12 h-12 opacity-20">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <p className="font-body text-sm text-[var(--color-umber)]">
                Your cart is empty
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="text-xs font-body tracking-widest uppercase border-b border-[var(--color-void)] pb-0.5 text-[var(--color-void)]"
              >
                Browse the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-ash)]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 px-6 py-5">
                  <div className="relative w-20 h-24 shrink-0 bg-[var(--color-ash)] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm font-medium text-[var(--color-void)] line-clamp-2">
                      {item.name}
                    </p>
                    <p className="text-xs font-body text-[var(--color-umber)] mt-0.5">
                      {item.condition}{item.edition ? ` · ${item.edition}` : ""}
                    </p>
                    <p className="font-body text-sm font-medium text-[var(--color-void)] mt-2">
                      {formatPKR(item.price)}
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-[var(--color-ash)]">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-2 py-1 text-[var(--color-void)] hover:text-[var(--color-cinnabar)] transition-colors text-sm"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="px-3 py-1 text-sm font-body min-w-[32px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-2 py-1 text-[var(--color-void)] hover:text-[var(--color-cinnabar)] transition-colors text-sm"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs font-body text-[var(--color-umber)] hover:text-[var(--color-cinnabar)] transition-colors underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--color-ash)] px-6 py-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="font-body text-sm text-[var(--color-umber)] tracking-wide">
                Subtotal
              </span>
              <span className="font-body text-lg font-medium text-[var(--color-void)]">
                {formatPKR(total)}
              </span>
            </div>
            <p className="text-xs font-body text-[var(--color-umber)] opacity-70">
              Shipping and taxes calculated at checkout.
            </p>
            <button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className="w-full py-4 bg-obsidian text-platinum text-sm font-body tracking-widest uppercase text-center hover:bg-cobalt transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              Order via WhatsApp
            </button>

            {fallbackUrl && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800 text-center">
                Popup window was blocked by your browser.{" "}
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-amber-900"
                >
                  Click here to open WhatsApp
                </a>
              </div>
            )}

            <button
              onClick={closeCart}
              className="text-xs font-body text-[var(--color-umber)] tracking-wide underline"
            >
              Continue shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
