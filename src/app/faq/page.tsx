"use client";

import { useState } from "react";
import { formatPKR } from "@/lib/currency";
import { FAQPageSchema } from "@/components/seo/StructuredData";

const FAQS = [
  {
    q: "Where can I buy a PS5 in Karachi?",
    a: "You can buy PS5 consoles at Game Station in Karachi. We offer both new and certified pre-owned PlayStation 5 consoles with nationwide shipping across Pakistan. Visit our store in Gulzar-e-Hijri or order online for delivery.",
  },
  {
    q: "Is it safe to buy a used PS5 in Pakistan?",
    a: "Yes, when you buy from Game Station. All pre-owned consoles undergo our rigorous 'Tested, Cleaned & Certified' inspection process. Our technicians verify thermal performance, power delivery, optical drives, and controller functionality before certification.",
  },
  {
    q: "What's the price of PS5 in Pakistan?",
    a: "PS5 prices in Pakistan vary based on model (Standard vs Digital Edition) and condition (new vs certified pre-owned). Check our product catalog for current pricing starting from competitive market rates with 15-Day Checking Warranty included.",
  },
  {
    q: "Do you sell refurbished gaming consoles?",
    a: "Yes, Game Station sells certified refurbished gaming consoles including PS5, Xbox Series X, and Nintendo Switch. All refurbished units are tested, cleaned, and backed by our 7-day testing guarantee.",
  },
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
    a: "We provide a 15-Day Checking Warranty on all consoles and hardware. If your item experiences any technical malfunction, return it with the original packaging and intact warranty seals for a repair, replacement, or store credit.",
  },
  {
    q: "How should I care for and maintain my console?",
    a: "Position your console in an open, well-ventilated area away from dust and enclosed cabinets. Periodically clear air intake vents, avoid moving the console while a disc is spinning, and use surge protectors to protect internal power supplies.",
  },
  {
    q: "Do you offer Xbox Series X in Pakistan?",
    a: "Yes, Game Station stocks Xbox Series X and Series S consoles in Karachi. We offer both new and certified pre-owned units with full testing and 15-Day Checking Warranty coverage.",
  },
  {
    q: "Can I buy Nintendo Switch in Karachi?",
    a: "Absolutely. Game Station carries Nintendo Switch, Switch OLED, and Switch Lite models. All units are tested and certified, with options for new and pre-owned consoles available.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash on delivery, bank transfers, and digital payment methods. All transactions are secure, and we provide proper receipts for 15-Day Checking Warranty claims.",
  },
  {
    q: "Do you ship gaming consoles to other cities in Pakistan?",
    a: "Yes, we ship nationwide across Pakistan including Lahore, Islamabad, Rawalpindi, Faisalabad, and other major cities. All shipments are insured and tracked for safe delivery.",
  },
];

const faqSchemaData = FAQS.map(faq => ({
  question: faq.q,
  answer: faq.a.replace(/PKR/g, "Pakistani Rupees"),
}));

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <FAQPageSchema faqs={faqSchemaData} />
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
            <article key={i} className="py-6">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                className="w-full flex items-center justify-between text-left"
              >
                <h2 className="font-display text-xl italic text-[var(--color-void)]">
                  {faq.q}
                </h2>
                <span className="text-sm font-body not-italic ml-4 text-[var(--color-cinnabar)] shrink-0">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div id={`faq-answer-${i}`} className="mt-4">
                  <p className="font-body text-sm text-[var(--color-void)] opacity-80 leading-relaxed max-w-[680px]">
                    {faq.a}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
      </div>
      </>
  );
}
