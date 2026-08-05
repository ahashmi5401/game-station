"use client";

import { useState } from "react";
import { formatPKR } from "@/lib/currency";

const FAQS = [
  {
    q: "How are Game Station consoles and hardware sourced & tested?",
    a: "All pre-owned and refurbished hardware undergoes our rigorous 'Tested, Cleaned & Certified' inspection process. Our certified technicians check thermal performance, power delivery, optical drives, controller drift, and output ports before any item is certified for sale.",
  },
  {
    q: "What is your shipping policy?",
    a: `We offer complimentary shipping across Pakistan on all orders above ${formatPKR(15000)}. Orders below ${formatPKR(15000)} incur a flat rate of ${formatPKR(500)}. All shipments are securely packed and fully insured.`,
  },
  {
    q: "How do returns and hardware warranties work?",
    a: "We provide a 7-day testing guarantee and warranty on all consoles and hardware. If your item experiences any technical malfunction, return it with the original packaging and intact warranty seals for a repair, replacement, or store credit.",
  },
  {
    q: "How should I care for and maintain my console?",
    a: "Position your console in an open, well-ventilated area away from dust and enclosed cabinets. Periodically clear air intake vents, avoid moving the console while a disc is spinning, and use surge protectors to protect internal power supplies.",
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
          Everything you need to know about our certified hardware, shipping, and console maintenance.
        </p>

        <div className="divide-y divide-[var(--color-ash)] border-y border-[var(--color-ash)]">
          {FAQS.map((faq, i) => (
            <div key={i} className="py-6">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                className="w-full flex items-center justify-between text-left font-display text-xl italic text-[var(--color-void)]"
              >
                {faq.q}
                <span className="text-sm font-body not-italic ml-4 text-[var(--color-cinnabar)]">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p id={`faq-answer-${i}`} className="mt-4 font-body text-sm text-[var(--color-void)] opacity-80 leading-relaxed max-w-[680px]">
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
