"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { formatPKR } from "@/lib/currency";
import Image from "next/image";
import Link from "next/link";

type Step = "shipping" | "payment" | "confirmation";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", zip: "", country: "Pakistan",
  });
  const [payment, setPayment] = useState({
    cardNumber: "", expiry: "", cvv: "", name: "",
  });

  const subtotal = totalPrice();
  const shippingCost = subtotal > 300 ? 0 : 15;
  const total = subtotal + shippingCost;

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px] flex flex-col items-center justify-center gap-5 px-5 text-center">
        <h1 className="font-display text-4xl italic text-[var(--color-void)]">Nothing to checkout.</h1>
        <Link href="/products" className="px-8 py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase">
          Browse Collection
        </Link>
      </div>
    );
  }

  if (step === "confirmation") {
    return (
      <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px] flex flex-col items-center justify-center gap-6 px-5 text-center">
        <div className="w-12 h-12 rounded-full bg-[var(--color-abyss)] flex items-center justify-center mb-2">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="font-display text-4xl md:text-5xl italic text-[var(--color-void)]">
          Order confirmed.
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] max-w-[360px] leading-loose">
          Thank you for your order. You&apos;ll receive a confirmation email shortly. We&apos;ll let you know when it ships.
        </p>
        <div className="bg-[var(--color-void)] px-8 py-3 font-body text-xs tracking-widest uppercase text-white">
          Order #ARK-{Math.floor(Math.random() * 90000) + 10000}
        </div>
        <Link href="/products" className="mt-2 text-xs font-body tracking-widest uppercase border-b border-[var(--color-void)] pb-0.5 text-[var(--color-void)]">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 py-10 md:py-14">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-10">
          {(["shipping", "payment"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 text-xs font-body tracking-widest uppercase ${step === s ? "text-[var(--color-void)]" : "text-[var(--color-umber)] opacity-50"}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border ${step === s ? "border-[var(--color-void)] bg-[var(--color-void)] text-white" : "border-[var(--color-ash)]"}`}>
                  {i + 1}
                </span>
                <span className="hidden sm:block capitalize">{s}</span>
              </div>
              {i === 0 && <span className="text-[var(--color-ash)]">—</span>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 md:gap-16">
          {/* Form */}
          <div>
            {step === "shipping" && (
              <div className="flex flex-col gap-6">
                <h1 className="font-display text-3xl italic text-[var(--color-void)]">Shipping details</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "firstName", label: "First name", type: "text" },
                    { name: "lastName", label: "Last name", type: "text" },
                    { name: "email", label: "Email address", type: "email" },
                    { name: "phone", label: "Phone number", type: "tel" },
                  ].map((field) => (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={shipping[field.name as keyof typeof shipping]}
                        onChange={(e) => setShipping({ ...shipping, [field.name]: e.target.value })}
                        className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-50 focus:border-[var(--color-void)] focus:outline-none transition-colors"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">Street address</label>
                    <input
                      type="text"
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">City</label>
                    <input type="text" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] focus:outline-none transition-colors" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">ZIP / Postal code</label>
                    <input type="text" value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] focus:outline-none transition-colors" />
                  </div>
                </div>
                <button
                  onClick={() => setStep("payment")}
                  className="w-full py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase hover:bg-[var(--color-abyss)] transition-colors mt-2"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === "payment" && (
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep("shipping")} className="text-xs font-body text-[var(--color-umber)] hover:text-[var(--color-void)] transition-colors">← Back</button>
                  <h2 className="font-display text-3xl italic text-[var(--color-void)]">Payment</h2>
                </div>
                <p className="text-xs font-body text-[var(--color-umber)] bg-[var(--color-ash)] px-4 py-3">
                  🔒 This is a demo. No real payment is processed.
                </p>
                <div className="flex flex-col gap-4">
                  {[
                    { name: "name", label: "Name on card", type: "text", placeholder: "As it appears on card" },
                    { name: "cardNumber", label: "Card number", type: "text", placeholder: "1234 5678 9012 3456" },
                  ].map((field) => (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder} value={payment[field.name as keyof typeof payment]} onChange={(e) => setPayment({ ...payment, [field.name]: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-50 focus:border-[var(--color-void)] focus:outline-none transition-colors" />
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">Expiry</label>
                      <input type="text" placeholder="MM / YY" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-50 focus:border-[var(--color-void)] focus:outline-none transition-colors" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">CVV</label>
                      <input type="text" placeholder="•••" value={payment.cvv} onChange={(e) => setPayment({ ...payment, cvv: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-50 focus:border-[var(--color-void)] focus:outline-none transition-colors" />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => { clearCart(); setStep("confirmation"); }}
                  className="w-full py-4 bg-[var(--color-cinnabar)] text-white text-xs font-body tracking-widest uppercase hover:bg-opacity-90 transition-opacity mt-2"
                >
                  Place Order — {formatPKR(total)}
                </button>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="bg-[var(--color-void)] p-6 h-fit">
            <h3 className="font-display text-xl italic text-[var(--color-dust)] mb-5">Your order</h3>
            <ul className="flex flex-col gap-4 mb-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <div className="relative w-14 h-16 shrink-0 bg-[var(--color-abyss)] overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover opacity-80" sizes="56px" />
                    <span className="absolute top-0 right-0 bg-[var(--color-cinnabar)] text-white text-[9px] w-4 h-4 flex items-center justify-center">{item.quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-body text-[var(--color-dust)] line-clamp-2">{item.name}</p>
                    <p className="text-[10px] font-body text-[var(--color-dust)] opacity-50 mt-0.5">{item.color} · {item.size}</p>
                  </div>
                  <span className="text-xs font-body text-[var(--color-dust)] shrink-0">{formatPKR(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="h-px bg-white bg-opacity-10 mb-4" />
            <div className="flex flex-col gap-2 text-xs font-body">
              <div className="flex justify-between text-[var(--color-dust)] opacity-60">
                <span>Subtotal</span><span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[var(--color-dust)] opacity-60">
                <span>Shipping</span><span>{shippingCost === 0 ? "Free" : formatPKR(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-[var(--color-dust)] font-medium text-sm mt-2">
                <span>Total</span><span>{formatPKR(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
