"use client";

import { useState } from "react";
import { formatPKR } from "@/lib/currency";

const FAQS = [
  {
    q: "Where are ARKIVE products manufactured?",
    a: "Our knitwear is produced in Hawick, Scotland; tailored pieces in Vicenza, Italy; and silk overshirts in Porto, Portugal. We partner strictly with ethical workshops.",
  },
  {
    q: "What is your shipping policy?",
    a: `We offer complimentary worldwide shipping on all orders above ${formatPKR(300)}. Orders below ${formatPKR(300)} incur a standard flat rate of ${formatPKR(15)}. All shipments are fully insured.`,
  },
  {
    q: "How do returns work?",
    a: "We accept unworn returns with original tags within 30 days of receipt. Return shipping is free for domestic customers.",
  },
  {
    q: "How do I care for silk and merino garments?",
    a: "Each product detail page includes specific care instructions. As a general rule, we recommend dry cleaning for silk and structured blazers, and gentle hand-washing or wool cycle for extra-fine merino.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[800px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <h1 className="font-display text-4xl md:text-6xl italic text-[var(--color-void)] mb-4">
          Frequently Asked Questions
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] mb-12">
          Everything you need to know about our collection, shipping, and care.
        </p>

        <div className="divide-y divide-[var(--color-ash)] border-y border-[var(--color-ash)]">
          {FAQS.map((faq, i) => (
            <div key={i} className="py-6">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left font-display text-xl italic text-[var(--color-void)]"
              >
                {faq.q}
                <span className="text-sm font-body not-italic ml-4 text-[var(--color-cinnabar)]">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p className="mt-4 font-body text-sm text-[var(--color-void)] opacity-80 leading-relaxed max-w-[680px]">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
