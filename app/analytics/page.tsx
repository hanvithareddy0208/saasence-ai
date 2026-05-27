import { SiteShell } from "../../components/site-shell";

const summary = [["Monthly Spend", "Rs. 2,840"], ["Yearly Spend", "Rs. 34,080"], ["Savings", "Rs. 1,200"]];

function Chart({ title }: { title: string }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-5 grid h-44 grid-cols-6 items-end gap-3">
        {[42, 72, 55, 90, 63, 80].map((height, index) => (
          <div key={index} className="rounded-t-xl bg-gradient-to-t from-cyan-400 to-violet-500" style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Analytics</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Spending Summary</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {summary.map(([label, value]) => (
            <div key={label} className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm text-slate-200">{label}</p>
              <p className="mt-3 text-3xl font-bold text-white">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Chart title="Monthly Expenses" />
          <Chart title="Category Distribution" />
          <Chart title="Subscription Trends" />
        </div>
      </section>
    </SiteShell>
  );
}
