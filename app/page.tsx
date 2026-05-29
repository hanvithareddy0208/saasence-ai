import Image from "next/image";
import Link from "next/link";
import { CTASection, SectionTitle } from "../components/page-sections";
import { SiteShell } from "../components/site-shell";

const trustedBy = ["Netflix", "Spotify", "Canva", "Adobe", "OpenAI", "Amazon Prime"];
const stats = [
  ["Rs. 18,400", "annual waste found"],
  ["14 days", "earlier renewal notice"],
  ["32%", "average overlap reduced"],
];
const problems = [
  ["Silent renewals", "Know what renews next, what changed price, and which payments need attention."],
  ["Tool overlap", "Spot duplicate software and services before they quietly expand your budget."],
  ["Scattered receipts", "Bring personal and team subscriptions into one clean operating view."],
  ["No action plan", "Turn spend data into precise cancel, downgrade, and consolidate recommendations."],
];
const steps = ["Connect or add subscriptions", "Review renewal intelligence", "Act on AI savings", "Export clean reports"];
const features = [
  ["Smart tracker", "Add every subscription with price, billing cycle, users, and renewal date."],
  ["Renewal alerts", "See upcoming renewals before they become surprise payments."],
  ["AI savings engine", "Get suggestions for high spend, duplicate categories, and plan changes."],
  ["Spend analytics", "Understand monthly spend and which tools cost the most."],
  ["Budget rules", "Keep subscription costs aligned with personal or team limits."],
  ["PDF reports", "Prepare clean summaries for monthly reviews and decision making."],
];
const previews = [
  {
    title: "Spending rhythm",
    rows: ["Monthly spend tracked", "Highest-cost service flagged", "Category totals updated"],
    metric: "Rs. 2,840",
  },
  {
    title: "Upcoming renewals",
    rows: ["Canva renews in 4 days", "ChatGPT renews in 9 days", "Netflix renews in 14 days"],
    metric: "3 alerts",
  },
  {
    title: "AI recommendations",
    rows: ["Review duplicate design tools", "Downgrade unused seats", "Move yearly plan for savings"],
    metric: "12% saving",
  },
];
const testimonials = [
  ["SaaSence helped me find three subscriptions I had forgotten about.", "Anaya Sharma"],
  ["The dashboard makes monthly spending easy to explain during reviews.", "Rahul Mehta"],
  ["AI suggestions gave our team a clear plan to reduce duplicate tools.", "Nisha Rao"],
];
const faqs = [
  ["Is SaaSence free?", "Yes. The Free plan lets you track up to 5 subscriptions with basic reminders."],
  ["How secure is my data?", "The project is designed around account privacy, clear permissions, and secure storage."],
  ["Can I cancel anytime?", "Yes. You can cancel or change your plan whenever your needs change."],
];

function DashboardPreview() {
  const bars = [42, 68, 54, 88, 72, 96];

  return (
    <div className="relative border border-white/10 bg-[#091310]/90 p-4 shadow-[0_34px_110px_rgba(0,0,0,0.34)] backdrop-blur rounded-lg">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <Image src="/saasense-mark.svg" alt="" width={34} height={34} />
          <div>
            <p className="font-mono text-sm font-bold text-white">Spend command</p>
            <p className="text-xs text-[#94a59c]">Live subscription control</p>
          </div>
        </div>
        <span className="rounded-full bg-[#78ffd6] px-3 py-1 text-xs font-bold text-[#07100f]">AI active</span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
            <p className="font-mono text-2xl font-bold text-white">{value}</p>
            <p className="mt-1 text-xs text-[#b9c6bd]">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-white">Monthly spend</p>
            <p className="text-xs font-bold text-[#78ffd6]">Rs. 2,840</p>
          </div>
          <div className="mt-5 grid h-40 grid-cols-6 items-end gap-2">
            {bars.map((height, index) => (
              <div key={index} className="rounded-t bg-[linear-gradient(180deg,#78ffd6,#ffb84d)]" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
          <p className="text-sm font-bold text-white">Next actions</p>
          <div className="mt-4 space-y-3 text-sm text-[#dce8df]">
            <p className="rounded-lg bg-[#07100f] p-3">Cancel unused music trial before Friday.</p>
            <p className="rounded-lg bg-[#07100f] p-3">Merge Canva and Adobe design seats.</p>
            <p className="rounded-lg bg-[#07100f] p-3">Move ChatGPT billing yearly to save Rs. 1,200.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-20">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#78ffd6]">SaaS subscription intelligence</p>
          <h1 className="mt-5 text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Control every subscription before it controls your budget.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#dce8df]">
            SaaSence AI turns renewals, spending, and overlapping tools into one clear command center with practical AI savings recommendations.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/register" className="rounded-full bg-[#78ffd6] px-6 py-3 text-sm font-bold text-[#07100f] shadow-[0_18px_48px_rgba(37,208,162,0.24)]">
              Get Started Free
            </Link>
            <Link href="/dashboard" className="rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white hover:bg-white/[0.08]">
              Open Dashboard
            </Link>
          </div>
        </div>
        <DashboardPreview />
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10">
        <p className="text-center text-sm font-bold uppercase tracking-[0.28em] text-[#78ffd6]">Built around the services you already pay for</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {trustedBy.map((logo) => (
            <div key={logo} className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-4 text-center font-bold text-white">{logo}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <SectionTitle title="Why Subscription Spend Gets Messy" description="The problem is not one subscription. It is renewals, hidden costs, and scattered visibility across many tools." />
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {problems.map(([title, text]) => (
            <div key={title} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
              <p className="text-lg font-bold text-white">{title}</p>
              <p className="mt-3 text-sm leading-7 text-[#cdd8d0]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <SectionTitle title="How SaaSence Solves It" description="A focused workflow takes users from subscription capture to confident cost decisions." />
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="rounded-lg border border-white/10 bg-[#091310]/80 p-5">
              <span className="font-mono text-sm font-bold text-[#ffcf8a]">0{index + 1}</span>
              <p className="mt-3 text-lg font-bold text-white">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <SectionTitle title="Top-Tier Features" description="Everything needed for subscription tracking, decisions, and reporting." />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map(([feature, description]) => (
            <div key={feature} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
              <p className="text-lg font-bold text-white">{feature}</p>
              <p className="mt-3 text-sm leading-7 text-[#cdd8d0]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-4 lg:grid-cols-3">
          {previews.map(({ title, rows, metric }) => (
            <div key={title} className="rounded-lg border border-white/10 bg-[#091310]/80 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-bold text-white">{title}</p>
                <span className="rounded-full bg-[#78ffd6]/15 px-3 py-1 text-xs font-bold text-[#78ffd6]">{metric}</span>
              </div>
              <div className="mt-5 space-y-3">
                {rows.map((row) => (
                  <div key={row} className="flex items-center gap-3 rounded-lg bg-white/[0.06] px-3 py-3 text-sm text-[#dce8df]">
                    <span className="h-2 w-2 rounded-full bg-[#78ffd6]" />
                    <span>{row}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-white">Pricing Preview</h2>
          <Link href="/pricing" className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold text-white hover:bg-white/[0.08]">View Pricing</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {["Free", "Pro", "Business"].map((plan) => (
            <div key={plan} className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
              <p className="text-2xl font-bold text-white">{plan}</p>
              <p className="mt-3 text-sm leading-7 text-[#cdd8d0]">A focused plan for managing subscription costs with less friction.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-6 py-10 md:grid-cols-3 lg:px-10">
        {testimonials.map(([quote, name]) => (
          <div key={name} className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
            <p className="text-sm leading-7 text-[#f8faf5]">&quot;{quote}&quot;</p>
            <p className="mt-4 font-bold text-white">{name}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <SectionTitle title="FAQ" />
        <div className="mt-6 grid gap-4">
          {faqs.map(([question, answer]) => (
            <div key={question} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
              <p className="font-bold text-white">{question}</p>
              <p className="mt-2 text-sm leading-7 text-[#cdd8d0]">{answer}</p>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </SiteShell>
  );
}
