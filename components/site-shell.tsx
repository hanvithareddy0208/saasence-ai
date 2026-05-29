"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { loadSettings, saveSettings } from "./settings-store";

const preAuthLinks = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const postAuthLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/subscriptions/add", label: "Add Subscription" },
  { href: "/subscriptions", label: "Manage" },
  { href: "/ai-insights", label: "AI Insights" },
  { href: "/settings", label: "Settings" },
];

function SunIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4V2.5M12 21.5V20M4 12H2.5M21.5 12H20M5.64 5.64 4.58 4.58M19.42 19.42l-1.06-1.06M18.36 5.64l1.06-1.06M4.58 19.42l1.06-1.06" />
      <circle cx="12" cy="12" r="4.2" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.4 14.4A7.7 7.7 0 0 1 9.6 3.6a8.7 8.7 0 1 0 10.8 10.8Z" />
    </svg>
  );
}

function getInitialTheme() {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem("saasense-theme") !== "light";
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const pathname = usePathname();
  const links = user ? postAuthLinks : preAuthLinks;

  useEffect(() => {
    document.documentElement.classList.toggle("theme-light", !isDark);
    document.documentElement.classList.toggle("theme-dark", isDark);
    window.localStorage.setItem("saasense-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    function syncTheme() {
      setIsDark(window.localStorage.getItem("saasense-theme") !== "light");
    }

    window.addEventListener("saasense-theme-updated", syncTheme);
    return () => window.removeEventListener("saasense-theme-updated", syncTheme);
  }, []);

  useEffect(() => {
    window.setTimeout(() => setMobileOpen(false), 0);
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/subscriptions") return pathname === "/subscriptions";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function toggleTheme() {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    try {
      saveSettings({ ...loadSettings(), theme: nextIsDark ? "dark" : "light" });
    } catch {
      window.localStorage.setItem("saasense-theme", nextIsDark ? "dark" : "light");
    }
  }

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-colors duration-300 ${
        isDark
          ? "bg-[linear-gradient(145deg,#07100f_0%,#0e1a18_48%,#141712_100%)] text-[#f8faf5]"
          : "bg-[linear-gradient(145deg,#f7faf9_0%,#edf5f2_48%,#fbfefd_100%)] text-[#111814]"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[520px] ${
          isDark
            ? "bg-[radial-gradient(circle_at_15%_0%,rgba(120,255,214,0.22),transparent_26%),radial-gradient(circle_at_88%_5%,rgba(255,184,77,0.16),transparent_25%)]"
            : "bg-[radial-gradient(circle_at_14%_0%,rgba(37,208,162,0.16),transparent_28%),radial-gradient(circle_at_88%_4%,rgba(56,189,248,0.12),transparent_26%)]"
        }`}
      />

      <header
        className={`sticky top-0 z-20 border-b backdrop-blur-2xl ${
          isDark
            ? "border-white/10 bg-[#07100f]/72"
            : "border-[#16352b]/10 bg-white/86 shadow-[0_12px_44px_rgba(22,53,43,0.08)]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <Link href="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap">
            <Image
              src="/saasense-mark.svg"
              alt="SaaSense AI logo"
              width={40}
              height={40}
              priority
              className="drop-shadow-[0_0_24px_rgba(120,255,214,0.28)]"
            />
            <span className={`font-mono text-lg font-bold sm:text-xl ${isDark ? "text-[#f8faf5]" : "text-[#111814]"}`}>
              SaaSence AI
            </span>
          </Link>

          <nav
            className={`hidden flex-1 items-center justify-center gap-1 rounded-full px-2 py-1.5 text-sm font-semibold md:flex ${
              isDark
                ? "border border-white/10 bg-white/[0.06] text-[#dce8df]"
                : "border border-[#16352b]/10 bg-white/85 text-[#33423c] shadow-[0_8px_28px_rgba(22,53,43,0.06)]"
            }`}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2.5 transition ${
                  isActive(link.href)
                    ? "bg-[#78ffd6] text-[#07100f] shadow-[0_10px_30px_rgba(37,208,162,0.24)]"
                    : isDark
                      ? "hover:-translate-y-0.5 hover:bg-white/[0.08] hover:text-[#78ffd6]"
                      : "hover:-translate-y-0.5 hover:bg-[#111814]/5 hover:text-[#0b7d62]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className={`rounded-full border px-3 py-2 text-sm font-semibold transition md:hidden ${
                isDark
                  ? "border-white/15 text-white hover:bg-white/[0.08]"
                  : "border-[#111814]/15 text-[#111814] hover:bg-white/70"
              }`}
            >
              Menu
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:scale-105 sm:h-11 sm:w-11 ${
                isDark
                  ? "bg-white/[0.08] text-[#ffcf8a] hover:bg-white/[0.14]"
                  : "bg-[#e1f1eb] text-[#0b3b2f] hover:bg-[#d2e9e0]"
              }`}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <AuthControls isDark={isDark} />
          </div>
        </div>

        {mobileOpen && (
          <div className="mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6 md:hidden">
            <nav className={`grid gap-2 rounded-lg border p-3 ${isDark ? "border-white/10 bg-[#07100f]/94" : "border-[#111814]/10 bg-white/95"}`}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-4 py-3 text-sm font-semibold ${
                    isActive(link.href)
                      ? "bg-[#78ffd6] text-[#07100f]"
                      : isDark
                        ? "text-[#f8faf5] hover:bg-white/[0.08]"
                        : "text-[#111814] hover:bg-[#111814]/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10 page-enter">{children}</main>

      <footer className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-12 lg:px-10">
        <div className={`border-t px-0 py-8 ${isDark ? "border-white/10" : "border-[#111814]/10"}`}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <div className="flex items-center gap-3">
                <Image src="/saasense-mark.svg" alt="SaaSence AI logo" width={38} height={38} />
                <p className={`font-mono text-xl font-bold ${isDark ? "text-white" : "text-[#111814]"}`}>
                  SaaSence AI
                </p>
              </div>
              <p className={`mt-4 max-w-xl text-sm leading-7 ${isDark ? "text-[#cdd8d0]" : "text-[#4c5c54]"}`}>
                Track subscriptions, monitor renewal dates, find savings with AI, and generate reports from one calm command center.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/dashboard" className="rounded-full bg-[#78ffd6] px-4 py-2 text-sm font-bold text-[#07100f]">
                  Open Dashboard
                </Link>
                <Link
                  href="/subscriptions/add"
                  className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                    isDark ? "border-white/20 text-white" : "border-[#111814]/15 text-[#111814]"
                  }`}
                >
                  Add Subscription
                </Link>
              </div>
            </div>

            <div className={`grid gap-6 text-sm sm:grid-cols-3 ${isDark ? "text-[#cdd8d0]" : "text-[#4c5c54]"}`}>
              <div>
                <p className={`font-semibold ${isDark ? "text-white" : "text-[#111814]"}`}>Company</p>
                <Link href="/about" className="mt-2 block hover:text-[#25d0a2]">About</Link>
                <Link href="/contact" className="mt-1 block hover:text-[#25d0a2]">Careers</Link>
                <Link href="/contact" className="mt-1 block hover:text-[#25d0a2]">Contact</Link>
              </div>
              <div>
                <p className={`font-semibold ${isDark ? "text-white" : "text-[#111814]"}`}>Resources</p>
                <Link href="/features" className="mt-2 block hover:text-[#25d0a2]">Blog</Link>
                <Link href="/contact" className="mt-1 block hover:text-[#25d0a2]">Help Center</Link>
              </div>
              <div>
                <p className={`font-semibold ${isDark ? "text-white" : "text-[#111814]"}`}>Legal</p>
                <Link href="/about" className="mt-2 block hover:text-[#25d0a2]">Privacy Policy</Link>
                <Link href="/about" className="mt-1 block hover:text-[#25d0a2]">Terms</Link>
              </div>
            </div>
          </div>
          <div className={`mt-8 border-t pt-5 text-sm ${isDark ? "border-white/10 text-[#cdd8d0]" : "border-[#111814]/10 text-[#4c5c54]"}`}>
            Copyright 2026 SaaSence AI. Built for smart subscription management.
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
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="flex items-center gap-2"
            type="button"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#78ffd6] text-sm font-bold text-[#07100f]">{initials}</div>
            <div className={`hidden sm:block ${isDark ? "text-white" : "text-[#111814]"}`}>
              <div className="text-sm font-semibold">{user.name || "Unnamed user"}</div>
              <div className={`text-xs ${isDark ? "text-[#aebbb3]" : "text-[#5c6b63]"}`}>{maskEmail(user.email)}</div>
            </div>
          </button>
          <button
            onClick={() => logout()}
            className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
              isDark ? "border-white/15 text-white hover:bg-white/[0.08]" : "border-[#111814]/15 text-[#111814] hover:bg-white/70"
            }`}
          >
            Logout
          </button>
        </div>

        {open && (
          <div className={`absolute right-0 mt-3 w-56 rounded-lg border p-2 shadow-2xl ${isDark ? "border-white/10 bg-[#07100f]/92" : "border-[#111814]/10 bg-white/95"}`}>
            <a href="/subscriptions/add" className="block rounded px-3 py-2 text-sm hover:bg-white/[0.08]">Add subscription</a>
            <a href="/subscriptions" className="mt-1 block rounded px-3 py-2 text-sm hover:bg-white/[0.08]">Manage subscriptions</a>
            <a href="/settings" className="mt-1 block rounded px-3 py-2 text-sm hover:bg-white/[0.08]">Settings</a>
            <a href="/profile" className="mt-1 block rounded px-3 py-2 text-sm hover:bg-white/[0.08]">Profile</a>
            <a href="/reports" className="mt-1 block rounded px-3 py-2 text-sm hover:bg-white/[0.08]">Reports</a>
            <button onClick={() => { setOpen(false); logout(); }} className="mt-2 w-full rounded bg-[#78ffd6] px-3 py-2 text-sm font-bold text-[#07100f]">Sign out</button>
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
            ? "border-white/15 text-white hover:border-[#78ffd6]/60 hover:bg-white/[0.08]"
            : "border-[#111814]/15 text-[#111814] hover:border-[#25d0a2]/60 hover:bg-white/70"
        }`}
      >
        Login
      </Link>
      <Link
        href="/register"
        className="rounded-full bg-[#78ffd6] px-3.5 py-2 text-sm font-bold text-[#07100f] shadow-[0_12px_32px_rgba(37,208,162,0.24)] transition hover:scale-[1.01] sm:px-4"
      >
        Get Started
      </Link>
    </>
  );
}
