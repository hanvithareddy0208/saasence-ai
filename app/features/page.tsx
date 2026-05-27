import { SiteShell } from "../../components/site-shell";

const sections = [
  ["Subscription Tracking", "Track every subscription from one dashboard.", "Tracking dashboard"],
  ["Renewal Alerts", "Get alerts before payments are deducted.", "Notification preview"],
  ["Spending Analytics", "Visualize where your money goes.", "Graphs"],
  ["AI Recommendations", "AI finds subscriptions you can cancel.", "Recommendation card"],
  ["Reports", "Generate monthly and yearly reports.", "PDF report preview"],
];

export default function FeaturesPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Features</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold text-white sm:text-5xl">Everything You Need To Manage Subscriptions</h1>
        <div className="mt-10 grid gap-6">
          {sections.map(([title, text, image]) => (
            <div key={title} className="grid gap-5 rounded-[28px] border border-white/10 bg-white/5 p-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h2 className="text-2xl font-semibold text-white">{title}</h2>
                <p className="mt-3 text-base leading-8 text-slate-200">{text}</p>
              </div>
              <div className="rounded-2xl border border-cyan-200/20 bg-slate-950/70 p-5">
                <p className="text-sm font-semibold text-cyan-200">{image}</p>
                <div className="mt-4 h-32 rounded-xl bg-gradient-to-br from-cyan-400/20 via-emerald-400/10 to-violet-500/25" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
