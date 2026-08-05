"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok && res.status !== 200) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Unable to connect. Please check your internet and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[400px]">
      <Link
        href="/login"
        className="inline-flex items-center gap-2 text-xs font-body tracking-widest uppercase text-[var(--color-umber)] hover:text-[var(--color-void)] transition-colors mb-8"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to sign in
      </Link>

      {submitted ? (
        <div className="flex flex-col gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--color-abyss)] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="font-display text-3xl italic text-[var(--color-void)]">
            Check your email.
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)] leading-loose">
            If an account exists for <strong className="text-[var(--color-void)]">{email}</strong>, we&apos;ve sent a password reset link. Check your inbox and spam folder.
          </p>
          <p className="font-body text-xs text-[var(--color-umber)] opacity-60 mt-2">
            Didn&apos;t receive it?{" "}
            <button
              onClick={() => { setSubmitted(false); setError(""); }}
              className="underline hover:text-[var(--color-void)] transition-colors"
            >
              Try again
            </button>
          </p>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <h1 className="font-display text-4xl italic text-[var(--color-void)]">
              Forgot password.
            </h1>
            <p className="font-body text-sm text-[var(--color-umber)] mt-2 leading-relaxed">
              Enter your email and we&apos;ll send a link to reset your password.
            </p>
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-sm font-body text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="reset-email" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
                Email address
              </label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              id="forgot-submit-btn"
              disabled={loading || !email}
              className="w-full py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase mt-2 hover:bg-[var(--color-abyss)] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Sending…" : "Send reset link"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
