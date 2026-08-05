"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [field]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords don't match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.toLowerCase().trim(),
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed.");
        return;
      }

      setSuccessMessage(
        data.message ||
          "Check your email to verify your account before signing in."
      );
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-8">
        <h1 className="font-display text-4xl italic text-[var(--color-void)]">
          Create account.
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] mt-2">
          Join Game Station. No subscriptions, no spam.
        </p>
      </div>

      {successMessage ? (
        <div className="flex flex-col gap-6">
          <div className="p-6 border border-emerald-500/30 bg-emerald-500/10 rounded">
            <div className="flex items-center gap-3 mb-2 text-emerald-400 font-medium font-body text-base">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Check your email
            </div>
            <p className="text-sm font-body text-[var(--color-void)] leading-relaxed">
              {successMessage}
            </p>
            <p className="text-xs font-body text-[var(--color-umber)] mt-3 opacity-80">
              We sent a verification link to <span className="font-semibold text-[var(--color-void)]">{form.email}</span>.
            </p>
          </div>
          <Link
            href="/login"
            className="w-full py-4 bg-obsidian text-platinum text-xs font-body tracking-widest uppercase text-center hover:bg-cobalt transition-colors"
          >
            Go to Sign In
          </Link>
        </div>
      ) : (
        <>
          {error && (
            <div className="mb-5 px-4 py-3 border-l-2 border-[var(--color-cinnabar)] bg-[var(--color-cinnabar)] bg-opacity-5">
              <p className="text-sm font-body text-[var(--color-cinnabar)]">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {[
          { id: "name", label: "Full name", type: "text", value: form.name, field: "name" as const, placeholder: "Your name", autocomplete: "name" },
          { id: "email", label: "Email address", type: "email", value: form.email, field: "email" as const, placeholder: "you@example.com", autocomplete: "email" },
        ].map((input) => (
          <div key={input.id} className="flex flex-col gap-1.5">
            <label htmlFor={input.id} className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
              {input.label}
            </label>
            <input
              id={input.id}
              type={input.type}
              value={input.value}
              onChange={update(input.field)}
              autoComplete={input.autocomplete}
              required
              placeholder={input.placeholder}
              className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
            />
          </div>
        ))}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={update("password")}
              autoComplete="new-password"
              required
              placeholder="Min. 6 characters"
              className="w-full px-4 py-3 pr-12 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-umber)]" aria-label="Toggle password">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="confirmPassword" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={update("confirmPassword")}
            autoComplete="new-password"
            required
            placeholder="Repeat password"
            className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          id="signup-submit-btn"
          disabled={loading}
          className="w-full py-4 bg-obsidian text-platinum text-xs font-body tracking-widest uppercase mt-2 hover:bg-cobalt disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
      </>
      )}

      <div className="mt-8 pt-6 border-t border-[var(--color-ash)]">
        <p className="font-body text-sm text-[var(--color-umber)]">
          Already have an account?{" "}
          <Link href="/login" className="text-[var(--color-void)] hover:text-[var(--color-cinnabar)] transition-colors font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
