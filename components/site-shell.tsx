"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";

const preAuthLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const postAuthLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/subscriptions", label: "Subscriptions" },
  { href: "/ai-insights", label: "AI Insights" },
  { href: "/profile", label: "Profile" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("saasense-theme");
    window.setTimeout(() => setIsDark(savedTheme !== "light"), 0);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("theme-light", !isDark);
    document.documentElement.classList.toggle("theme-dark", isDark);
    window.localStorage.setItem("saasense-theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.22),_transparent_22%),linear-gradient(135deg,#020617_0%,#0f172a_52%,#111827_100%)] text-slate-50"
          : "bg-[linear-gradient(135deg,#f8fbff_0%,#eef4ff_45%,#ffffff_100%)] text-slate-900"
      }`}
    >
      <header
        className={`sticky top-0 z-20 border-b backdrop-blur-xl ${
          isDark
            ? "border-white/10 bg-slate-950/55"
            : "border-slate-200 bg-white/85"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 pt-6 pb-4 sm:px-6 lg:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap">
            <Image
              src="/saasense-mark.svg"
              alt="SaaSense AI logo"
              width={42}
              height={42}
              priority
              className="drop-shadow-[0_0_24px_rgba(34,211,238,0.28)]"
            />
            <span
              className={`text-lg font-[cursive] sm:text-xl ${
                isDark ? "text-cyan-100" : "text-slate-900"
              }`}
            >
              SaaSence AI
            </span>
          </Link>

          <nav
            className={`hidden flex-1 items-center justify-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-medium tracking-[0.02em] md:flex ${
              isDark
                ? "border border-white/10 bg-white/5 text-slate-100"
                : "border border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            {(user ? postAuthLinks : preAuthLinks).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2.5 transition ${
                  isDark
                    ? "hover:bg-white/5 hover:text-cyan-200"
                    : "hover:bg-slate-100 hover:text-cyan-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsDark((current) => !current)}
              aria-label="Toggle dark mode"
              className={`rounded-full border px-3 py-2 transition sm:px-4 ${
                isDark
                  ? "border-white/15 hover:border-cyan-200/60 hover:bg-white/5"
                  : "border-slate-300 hover:border-cyan-500/60 hover:bg-slate-50"
              }`}
            >
              {isDark ? (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            {/* auth controls */}
            <AuthControls isDark={isDark} />
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mx-auto w-full max-w-7xl px-6 pb-10 pt-12 lg:px-10">
        <div
          className={`rounded-[28px] border px-6 py-8 backdrop-blur ${
            isDark
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white/90"
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/saasense-mark.svg"
                  alt="SaaSence AI logo"
                  width={38}
                  height={38}
                />
                <p className={`text-xl font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                  SaaSence AI
                </p>
              </div>
              <p className={`mt-4 max-w-xl text-sm leading-7 ${isDark ? "text-slate-200" : "text-slate-600"}`}>
                Track subscriptions, monitor renewal dates, find savings with AI, and generate reports from one simple dashboard.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/dashboard" className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
                  Open Dashboard
                </Link>
                <Link href="/subscriptions/add" className={`rounded-full border px-4 py-2 text-sm font-semibold ${isDark ? "border-white/20 text-white" : "border-slate-300 text-slate-900"}`}>
                  Add Subscription
                </Link>
              </div>
            </div>
            <div className="grid gap-6 text-sm sm:grid-cols-3">
            <div>
              <p className="font-semibold">Company</p>
              <Link href="/about" className="mt-2 block text-slate-300">About</Link>
              <Link href="/contact" className="mt-1 block text-slate-300">Careers</Link>
              <Link href="/contact" className="mt-1 block text-slate-300">Contact</Link>
            </div>
            <div>
              <p className="font-semibold">Resources</p>
              <Link href="/features" className="mt-2 block text-slate-300">Blog</Link>
              <Link href="/contact" className="mt-1 block text-slate-300">Help Center</Link>
            </div>
            <div>
              <p className="font-semibold">Legal</p>
              <Link href="/about" className="mt-2 block text-slate-300">Privacy Policy</Link>
              <Link href="/about" className="mt-1 block text-slate-300">Terms</Link>
            </div>
            </div>
          </div>
          <div className={`mt-8 border-t pt-5 text-sm ${isDark ? "border-white/10 text-slate-300" : "border-slate-200 text-slate-600"}`}>
            © 2026 SaaSence AI. Built for smart subscription management.
          </div>
        </div>
      </footer>
    </div>
  );
}

function AuthControls({ isDark }: { isDark: boolean }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  function maskEmail(email?: string) {
    if (!email) return "";
    const [local, domain] = email.split("@");
    if (!domain) return email;
    return `${local.slice(0, 1)}***@${domain}`;
  }

  if (user) {
    const initials = (user.name || "")
      .split(" ")
      .map((s) => s[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("") || "U";

    return (
      <div className="relative">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="flex items-center gap-2"
            type="button"
          >
            <div className="h-9 w-9 flex items-center justify-center rounded-full bg-gradient-to-tr from-[#0EA5E9] to-[#8B5CF6] text-sm font-semibold text-slate-900">{initials}</div>
            <div className={`hidden sm:block ${isDark ? "text-white" : "text-slate-900"}`}>
              <div className="text-sm font-semibold">{user.name || "Unnamed user"}</div>
              <div className="text-xs text-slate-400">{maskEmail(user.email)}</div>
            </div>
          </button>
          <button
            onClick={() => logout()}
            className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${isDark ? "border-white/15 text-white hover:bg-white/5" : "border-slate-300 text-slate-900 hover:bg-slate-50"}`}
          >
            Logout
          </button>
        </div>

        {open && (
          <div className={`absolute right-0 mt-3 w-56 rounded-lg border bg-white/5 p-2 ${isDark ? "border-white/10 bg-slate-950/80" : "border-slate-200 bg-white/95"}`}>
            <a href="/profile" className="block rounded px-3 py-2 text-sm hover:bg-white/5">Profile</a>
            <a href="/subscriptions" className="mt-1 block rounded px-3 py-2 text-sm hover:bg-white/5">Manage subscriptions</a>
            <a href="/reports" className="mt-1 block rounded px-3 py-2 text-sm hover:bg-white/5">Reports</a>
            <button onClick={() => { setOpen(false); logout(); }} className="mt-2 w-full rounded bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-3 py-2 text-sm font-semibold text-slate-900">Sign out</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <Link
        href="/login"
        className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition sm:px-4 ${
          isDark
            ? "border-white/15 text-white hover:border-cyan-200/60 hover:bg-white/5"
            : "border-slate-300 text-slate-900 hover:border-cyan-500/60 hover:bg-slate-50"
        }`}
      >
        Login
      </Link>
      <Link
        href="/register"
        className="rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] sm:px-4"
      >
        Get Started
      </Link>
    </>
  );
}
