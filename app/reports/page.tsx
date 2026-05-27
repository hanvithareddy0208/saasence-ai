import { SiteShell } from "../../components/site-shell";

export default function ReportsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Reports</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Generate Reports</h1>
        <div className="mt-8 flex flex-wrap gap-3">
          {["Monthly", "Quarterly", "Yearly"].map((item) => (
            <button key={item} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white">{item}</button>
          ))}
        </div>
        <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold text-white">Export</h2>
          <div className="mt-4 flex gap-3">
            <button className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950">PDF</button>
            <button className="rounded-full bg-violet-400 px-5 py-2 text-sm font-semibold text-slate-950">Excel</button>
          </div>
        </div>
        <div className="mt-8 rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
          <h2 className="text-xl font-semibold text-white">Download History</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-100">
            <p className="rounded-2xl bg-white/5 p-4">April 2026 monthly report</p>
            <p className="rounded-2xl bg-white/5 p-4">Q1 2026 savings report</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
