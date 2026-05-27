import { SiteShell } from "../../components/site-shell";

const stats = [["Total Subscriptions", "12"], ["Monthly Cost", "Rs. 2,840"], ["Upcoming Renewals", "3"], ["Potential Savings", "Rs. 1,200"]];
const recent = [["Netflix", "Entertainment", "Rs. 649"], ["ChatGPT", "AI Tool", "Rs. 1,999"], ["Canva", "Design", "Rs. 499"]];

export default function DashboardPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-r from-cyan-400/15 to-violet-500/15 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Welcome Banner</p>
          <h1 className="mt-3 text-4xl font-bold text-white">Good Morning, Hanvitha</h1>
          <p className="mt-3 text-slate-200">Here is your subscription spending, renewal activity, and AI savings summary.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-200">{label}</p>
              <p className="mt-3 text-3xl font-bold text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
            <h2 className="text-xl font-semibold text-white">Spending Chart</h2>
            <div className="mt-5 grid h-56 grid-cols-6 items-end gap-3">
              {[40, 66, 52, 88, 70, 94].map((height, index) => (
                <div key={index} className="rounded-t-xl bg-gradient-to-t from-cyan-400 to-violet-500" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">AI Suggestions Widget</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <p className="rounded-2xl bg-slate-950/70 p-4">Spotify unused for 30 days. Review or cancel before renewal.</p>
              <p className="rounded-2xl bg-slate-950/70 p-4">Canva and Adobe have overlapping design features.</p>
              <p className="rounded-2xl bg-slate-950/70 p-4">Switching ChatGPT to yearly billing can save Rs. 1,200.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Recent Subscriptions</h2>
            <div className="mt-4 space-y-3">
              {recent.map(([name, category, price]) => (
                <div key={name} className="flex items-center justify-between rounded-2xl bg-slate-950/70 px-4 py-3 text-sm text-slate-100">
                  <span>{name} - {category}</span><span>{price}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Upcoming Renewals</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-100">
              <p className="rounded-2xl bg-slate-950/70 px-4 py-3">Netflix renews tomorrow</p>
              <p className="rounded-2xl bg-slate-950/70 px-4 py-3">ChatGPT renews in 3 days</p>
              <p className="rounded-2xl bg-slate-950/70 px-4 py-3">Canva renews in 7 days</p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
