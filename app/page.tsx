import Link from "next/link";
import { SiteShell } from "../components/site-shell";

const trustedBy = ["Netflix", "Spotify", "Canva", "Adobe", "ChatGPT", "Amazon Prime"];
const problems = ["Forgotten Renewals", "Multiple Subscription Platforms", "Overspending", "No Spending Visibility"];
const steps = ["Add your subscriptions", "Track all expenses", "Receive smart reminders", "Get AI recommendations"];
const features = ["Subscription Tracker", "Renewal Alerts", "AI Insights", "Spending Analytics", "Budget Planning", "PDF Reports"];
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

function HeroImage() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 shadow-[0_30px_90px_rgba(14,165,233,0.24)] sm:min-h-[460px]">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="max-w-sm rounded-2xl border border-white/10 bg-slate-950/75 p-4 backdrop-blur">
          <p className="text-sm font-semibold text-cyan-200">Smart subscription dashboard</p>
          <p className="mt-2 text-sm leading-6 text-slate-100">See spending, renewals, and AI savings opportunities in one clean workspace.</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-10 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">SaaS subscription assistant</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-6xl">Stop Paying for Subscriptions You Do Not Use</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Track, analyze, and optimize all your subscriptions in one smart dashboard.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/register" className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950">Get Started Free</Link>
            <Link href="/dashboard" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white">Watch Demo</Link>
          </div>
        </div>
        <HeroImage />
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10">
        <p className="text-center text-sm uppercase tracking-[0.35em] text-cyan-200">Trusted By</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {trustedBy.map((logo) => (
            <div key={logo} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center font-semibold text-white">{logo}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <h2 className="text-3xl font-bold text-white">Why Subscription Management Is Difficult</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {problems.map((item) => (
            <div key={item} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-lg font-semibold text-white">{item}</p>
              <p className="mt-3 text-sm leading-7 text-slate-200">Subscriptions are easy to start and difficult to monitor without one organized system.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <h2 className="text-3xl font-bold text-white">How SaaSence Solves It</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="rounded-[24px] border border-cyan-200/20 bg-slate-950/70 p-5">
              <span className="text-sm font-semibold text-cyan-200">Step {index + 1}</span>
              <p className="mt-3 text-lg font-semibold text-white">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <h2 className="text-3xl font-bold text-white">Key Features</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature} className="rounded-[24px] border border-white/10 bg-white/5 p-5 text-lg font-semibold text-white">{feature}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-6 py-10 lg:grid-cols-3 lg:px-10">
        {["Spending Chart", "Upcoming Renewals", "AI Suggestions"].map((title) => (
          <div key={title} className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5">
            <p className="text-lg font-semibold text-white">{title}</p>
            <div className="mt-5 h-32 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20" />
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-white">Pricing Preview</h2>
          <Link href="/pricing" className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white">View Pricing</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {["Free", "Pro", "Business"].map((plan) => (
            <div key={plan} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
              <p className="text-2xl font-bold text-white">{plan}</p>
              <p className="mt-3 text-sm text-slate-200">A simple plan for managing subscription costs.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-6 py-10 md:grid-cols-3 lg:px-10">
        {testimonials.map(([quote, name]) => (
          <div key={name} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm leading-7 text-slate-100">&quot;{quote}&quot;</p>
            <p className="mt-4 font-semibold text-white">{name}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <h2 className="text-3xl font-bold text-white">FAQ</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map(([question, answer]) => (
            <div key={question} className="rounded-[20px] border border-white/10 bg-white/5 p-5">
              <p className="font-semibold text-white">{question}</p>
              <p className="mt-2 text-sm text-slate-200">{answer}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
