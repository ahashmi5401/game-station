"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="w-full max-w-[400px] text-sm font-body text-[var(--color-umber)]">
        Loading sign in…
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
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
          Welcome back.
        </h1>
        <p className="font-body text-sm text-[var(--color-umber)] mt-2">
          Sign in to your Game Station account.
        </p>
      </div>

      {error && (
        <div className="mb-5 px-4 py-3 border-l-2 border-[var(--color-cinnabar)] bg-[var(--color-cinnabar)] bg-opacity-5">
          <p className="text-sm font-body text-[var(--color-cinnabar)]">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="w-full px-4 py-3 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-xs font-body tracking-widest uppercase text-[var(--color-umber)]">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs font-body text-[var(--color-umber)] hover:text-[var(--color-cinnabar)] transition-colors">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 pr-12 bg-transparent border border-[var(--color-ash)] text-sm font-body text-[var(--color-void)] placeholder:text-[var(--color-umber)] placeholder:opacity-40 focus:border-[var(--color-void)] focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-umber)] hover:text-[var(--color-void)] transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          id="login-submit-btn"
          disabled={loading}
          className="w-full py-4 bg-obsidian text-platinum text-xs font-body tracking-widest uppercase mt-2 hover:bg-cobalt disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-[var(--color-ash)]">
        <p className="font-body text-sm text-[var(--color-umber)]">
          No account yet?{" "}
          <Link href="/signup" className="text-[var(--color-void)] hover:text-[var(--color-cinnabar)] transition-colors font-medium hover-underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
