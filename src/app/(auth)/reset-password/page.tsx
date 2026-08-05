"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] = useState("");

  // If token or email missing from URL, show an error immediately
  if (!token || !email) {
    return (
      <div className="w-full max-w-[400px]">
        <div className="flex flex-col gap-4">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d9381e" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
          <h1 className="font-display text-3xl italic text-[var(--color-void)]">
            Invalid reset link.
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)] leading-loose">
            This password reset link is incomplete or malformed. Please request a new one.
          </p>
          <Link
            href="/forgot-password"
            className="inline-flex items-center gap-2 text-xs font-body tracking-widest uppercase text-[var(--color-cinnabar)] hover:text-[var(--color-void)] transition-colors mt-2"
          >
            Request a new reset link
          </Link>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setValidationError("");

    // Client-side validation
    if (password.length < 6) {
      setValidationError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, email, newPassword: password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSuccess(true);
      }
    } catch {
      setError("Unable to connect. Please check your internet and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="w-full max-w-[400px]">
        <div className="flex flex-col gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--color-abyss)] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="font-display text-3xl italic text-[var(--color-void)]">
            Password reset!
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)] leading-loose">
            Your password has been updated successfully. You can now sign in with your new password.
          </p>
          <Link
            href="/login"
            className="w-full py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase mt-4 hover:bg-[var(--color-abyss)] transition-colors text-center block"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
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

      <div className="mb-8">
        <h1 className="font-display text-4xl italic text-[var(--color-void)]">
          Reset password.
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] mt-2 leading-relaxed">
          Choose a new password for your account.
        </p>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-sm font-body text-red-700">
          {error}
          {(error.includes("invalid") || error.includes("expired")) && (
            <Link
              href="/forgot-password"
              className="block mt-2 text-xs underline text-[var(--color-cinnabar)] hover:text-[var(--color-void)] transition-colors"
            >
              Request a new reset link →
            </Link>
          )}
        </div>
      )}

      {validationError && (
        <div className="mb-4 px-4 py-3 bg-amber-50 border border-amber-200 text-sm font-body text-amber-700">
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-password" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
            New password
          </label>
          <input
            id="new-password"
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setValidationError(""); }}
            required
            minLength={6}
            placeholder="Minimum 6 characters"
            autoComplete="new-password"
            className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="confirm-password" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
            Confirm new password
          </label>
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => { setConfirmPassword(e.target.value); setValidationError(""); }}
            required
            minLength={6}
            placeholder="Re-enter password"
            autoComplete="new-password"
            className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          id="reset-submit-btn"
          disabled={loading || !password || !confirmPassword}
          className="w-full py-4 bg-[var(--color-void)] text-white text-xs font-body tracking-widest uppercase mt-2 hover:bg-[var(--color-abyss)] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Resetting…" : "Reset password"}
        </button>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="w-full max-w-[400px]">
        <div className="font-body text-sm text-[var(--color-umber)]">Loading…</div>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  );
}
