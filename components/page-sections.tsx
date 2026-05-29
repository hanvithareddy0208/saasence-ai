import Link from "next/link";
import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: {
    href: string;
    label: string;
  };
  children?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, action, children }: PageHeaderProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 pt-14 lg:px-10">
      <div className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#78ffd6]">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#cdd8d0]">{description}</p>
        </div>
        {action && (
          <Link href={action.href} className="w-fit rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f] shadow-[0_16px_42px_rgba(37,208,162,0.22)]">
            {action.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function PageBody({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">{children}</div>;
}

export function SectionTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        {description && <p className="mt-3 max-w-2xl text-sm leading-7 text-[#cdd8d0]">{description}</p>}
      </div>
    </div>
  );
}

export function StatCard({ label, value, helper }: { label: string; value: string; helper?: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.14)]">
      <p className="text-sm text-[#cdd8d0]">{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
      {helper && <p className="mt-2 text-xs font-bold text-[#78ffd6]">{helper}</p>}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10">
      <div className="border-y border-white/10 bg-[linear-gradient(90deg,rgba(120,255,214,0.1),rgba(255,184,77,0.12))] px-4 py-10 text-center">
        <h2 className="text-3xl font-bold text-white">Ready to control your subscriptions?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#cdd8d0]">
          Add your subscriptions, track renewal dates, and let SaaSence AI show where you can save.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f]">
            Get Started Free
          </Link>
          <Link href="/dashboard" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white">
            Open Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav className="mb-5 flex flex-wrap gap-2 text-sm text-[#cdd8d0]" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {item.href ? <Link href={item.href} className="hover:text-[#78ffd6]">{item.label}</Link> : <span className="text-white">{item.label}</span>}
          {index < items.length - 1 && <span className="text-[#6d7d75]">/</span>}
        </span>
      ))}
    </nav>
  );
}
