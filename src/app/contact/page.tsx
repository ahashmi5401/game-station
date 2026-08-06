"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923000000000";
    const cleanPhone = phone.replace(/\D/g, "");
    
    const whatsappMsg = `*New Contact Inquiry - Game Station*\n\n` +
      `*Name:* ${form.name}\n` +
      `*Email:* ${form.email}\n` +
      `*Subject:* ${form.subject}\n\n` +
      `*Message:*\n${form.message}`;

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  }

  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[60px] md:pt-[72px]">
      <div className="max-w-[1000px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="mb-12">
          <span className="text-xs font-body tracking-[0.2em] uppercase text-[var(--color-cinnabar)] mb-3 block">
            Get in touch
          </span>
          <h1 className="font-display text-4xl md:text-6xl italic text-[var(--color-void)]">
            Client Care & Inquiries
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)] mt-3 max-w-[500px]">
            Our concierge team is available daily from 3:00 PM to 11:00 PM.
          </p>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-12">
          <div className="bg-white border border-[var(--color-ash)] p-6">
            <h3 className="font-display text-lg font-bold uppercase text-[var(--color-void)] mb-3">Visit Our Store</h3>
            <p className="font-body text-sm text-[var(--color-umber)] leading-relaxed">
              Plot A 1956, Gulzar-e-Hijri Block 1/1<br />
              Metrovil Colony, Karachi, 75330<br />
              Pakistan
            </p>
          </div>
          <div className="bg-white border border-[var(--color-ash)] p-6">
            <h3 className="font-display text-lg font-bold uppercase text-[var(--color-void)] mb-3">Store Hours</h3>
            <p className="font-body text-sm text-[var(--color-umber)] leading-relaxed">
              Daily: 3:00 PM – 11:00 PM<br />
              Open 7 days a week
            </p>
          </div>
          <div className="bg-white border border-[var(--color-ash)] p-6">
            <h3 className="font-display text-lg font-bold uppercase text-[var(--color-void)] mb-3">Contact</h3>
            <p className="font-body text-sm text-[var(--color-umber)] leading-relaxed">
              Phone: +92-336-2436704<br />
              WhatsApp: Available<br />
              Email: gamesstation688@gmail.com
            </p>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="bg-white border border-[var(--color-ash)] p-6 mb-12">
          <h3 className="font-display text-lg font-bold uppercase text-[var(--color-void)] mb-4">Find Us on Google Maps</h3>
          <div className="aspect-video w-full overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1234567890123!2d67.12345678901234!3d24.9260123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU1JzMzLjYiTiA2N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Game Station Location on Google Maps"
            />
          </div>
          <p className="font-body text-xs text-[var(--color-slate)] mt-3">
            Plot A 1956, Gulzar-e-Hijri Block 1/1, Metrovil Colony, Karachi, 75330
          </p>
        </div>
        </div>

        {submitted ? (
          <div className="bg-[var(--color-obsidian)] text-white p-10 max-w-[600px] border border-[var(--color-titanium)]/20 shadow-lg">
            <h2 className="font-display text-3xl font-bold uppercase text-[var(--color-volt)] mb-4">Message Redirected to WhatsApp</h2>
            <p className="font-body text-sm opacity-90 leading-relaxed">
              Thank you for reaching out! A member of our client care team will respond to you via <strong className="text-[var(--color-volt)]">WhatsApp</strong> shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[700px]">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] outline-none"
              />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] outline-none"
              />
            </div>
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] focus:border-[var(--color-void)] outline-none resize-none"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="px-8 py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase hover:bg-[var(--color-abyss)] transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
