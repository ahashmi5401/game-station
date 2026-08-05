"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
  session: { user?: { name?: string | null; email?: string | null; role?: string | null } } | null;
}

export default function MobileDrawer({
  open,
  onClose,
  links,
  session,
}: MobileDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-[var(--color-obsidian)] transition-opacity duration-300 ${
          open ? "opacity-70 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Gaming navigation menu"
        className={`fixed top-0 right-0 bottom-0 z-[70] w-[85vw] max-w-[340px] bg-[var(--color-obsidian)] text-white flex flex-col transition-transform duration-300 ease-[var(--ease-out-expo)] border-l border-[var(--color-titanium)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--color-titanium)]">
          <span className="font-display font-bold text-sm tracking-widest uppercase text-[var(--color-volt)]">
            Game Station
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center text-white hover:text-[var(--color-volt)] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 px-8 py-8 flex flex-col gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="font-display text-2xl font-bold text-white uppercase tracking-tight hover:text-[var(--color-volt)] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-4 h-px bg-[var(--color-titanium)]" />

          {session ? (
            <>
              {/* Admin Panel shortcut — only for admins */}
              {session.user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="font-body text-sm font-bold uppercase tracking-wider text-[var(--color-volt)] flex items-center gap-2 border border-[var(--color-volt)] px-4 py-2"
                >
                  ⚙ Admin Panel
                </Link>
              )}

              {/* Account & Wishlist — hidden for admin */}
              {session.user?.role !== "admin" && (
                <>
                  <Link
                    href="/account"
                    onClick={onClose}
                    className="font-body text-sm font-semibold uppercase text-[var(--color-slate)] tracking-wider"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/account/wishlist"
                    onClick={onClose}
                    className="font-body text-sm font-semibold uppercase text-[var(--color-volt)] tracking-wider flex items-center gap-2"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    My Wishlist &amp; Alerts
                  </Link>
                </>
              )}
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={onClose}
                className="font-body text-sm font-semibold uppercase text-white tracking-wider"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                onClick={onClose}
                className="font-body text-sm font-semibold uppercase text-[var(--color-volt)] tracking-wider"
              >
                Create Account
              </Link>
            </>
          )}
        </nav>

        {/* Footer */}
        <div className="px-8 py-6 text-[10px] font-body text-[var(--color-slate)] tracking-widest uppercase border-t border-[var(--color-titanium)]">
          Game Station Hardware © 2026
        </div>
      </div>
    </>
  );
}
