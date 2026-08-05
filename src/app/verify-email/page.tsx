"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function VerifyEmailPage() {
  return (
    <div className="bg-[var(--color-dust)] min-h-screen pt-[80px] pb-16 flex items-center justify-center px-5">
      <Suspense
        fallback={
          <div className="w-full max-w-[440px] text-center font-body text-sm text-[var(--color-umber)]">
            Loading verification…
          </div>
        }
      >
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email") || "";

  const [status, setStatus] = useState<"verifying" | "success" | "error">(
    token ? "verifying" : "error"
  );
  const [message, setMessage] = useState<string>(
    token ? "" : "Invalid verification link. Missing token or email."
  );

  const [resending, setResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!token || !email) return;

    let isMounted = true;

    async function verify() {
      try {
        const res = await fetch(
          `/api/auth/verify-email?token=${encodeURIComponent(
            token!
          )}&email=${encodeURIComponent(email)}`
        );
        const data = await res.json();

        if (!isMounted) return;

        if (res.ok) {
          setStatus("success");
          setMessage(
            data.message || "Your email has been successfully verified!"
          );
        } else {
          setStatus("error");
          setMessage(
            data.error ||
              "Verification link is invalid or has expired."
          );
        }
      } catch {
        if (!isMounted) return;
        setStatus("error");
        setMessage("An unexpected error occurred while verifying your email.");
      }
    }

    verify();

    return () => {
      isMounted = false;
    };
  }, [token, email]);

  async function handleResend() {
    if (!email) {
      setResendStatus({
        type: "error",
        text: "Email address is required to resend verification.",
      });
      return;
    }

    setResending(true);
    setResendStatus(null);

    try {
      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setResendStatus({
          type: "success",
          text:
            data.message ||
            "A new verification link has been sent to your email address.",
        });
      } else {
        setResendStatus({
          type: "error",
          text: data.error || "Failed to resend verification email.",
        });
      }
    } catch {
      setResendStatus({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="w-full max-w-[440px] bg-white dark:bg-obsidian border border-[var(--color-ash)] p-8 md:p-10 shadow-lg flex flex-col items-center text-center">
      {status === "verifying" && (
        <div className="flex flex-col items-center gap-4 py-6">
          <div className="w-10 h-10 border-2 border-[var(--color-void)] border-t-transparent rounded-full animate-spin" />
          <h1 className="font-display text-2xl italic text-[var(--color-void)]">
            Verifying your email…
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)]">
            Please wait while we confirm your account details.
          </p>
        </div>
      )}

      {status === "success" && (
        <div className="flex flex-col items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="font-display text-3xl italic text-[var(--color-void)]">
            Email Verified!
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)] leading-relaxed">
            {message}
          </p>
          <Link
            href="/login"
            className="w-full py-4 mt-4 bg-obsidian text-platinum text-xs font-body tracking-widest uppercase hover:bg-cobalt transition-colors block text-center"
          >
            Sign In Now
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="w-14 h-14 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <h1 className="font-display text-3xl italic text-[var(--color-void)]">
            Verification Failed
          </h1>
          <p className="font-body text-sm text-[var(--color-umber)] leading-relaxed">
            {message}
          </p>

          {resendStatus && (
            <div
              className={`w-full p-4 text-xs font-body border rounded text-left ${
                resendStatus.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-400"
              }`}
            >
              {resendStatus.text}
            </div>
          )}

          <div className="flex flex-col w-full gap-3 mt-3">
            <button
              onClick={handleResend}
              disabled={resending || !email}
              className="w-full py-3.5 bg-obsidian text-platinum text-xs font-body tracking-widest uppercase hover:bg-cobalt disabled:opacity-50 transition-colors"
            >
              {resending ? "Sending link…" : "Resend Verification Email"}
            </button>
            <Link
              href="/login"
              className="text-xs font-body text-[var(--color-umber)] hover:text-[var(--color-void)] underline"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
