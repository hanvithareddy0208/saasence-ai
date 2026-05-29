import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";

export default function ReportsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Reports"
        title="Generate Reports"
        description="Create monthly, quarterly, and yearly reports, then export them for project review or business use."
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "Reports" }]} />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Report Period</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {["Monthly", "Quarterly", "Yearly"].map((item) => (
                <button key={item} className="rounded-full border border-white/10 bg-slate-950/70 px-5 py-3 text-sm font-semibold text-white">{item}</button>
              ))}
            </div>
            <h2 className="mt-8 text-xl font-semibold text-white">Export</h2>
            <div className="mt-4 flex gap-3">
              <button className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950">PDF</button>
              <button className="rounded-full bg-violet-400 px-5 py-2 text-sm font-semibold text-slate-950">Excel</button>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
            <h2 className="text-xl font-semibold text-white">Download History</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-100">
              <p className="rounded-2xl bg-white/5 p-4">April 2026 monthly report</p>
              <p className="rounded-2xl bg-white/5 p-4">Q1 2026 savings report</p>
            </div>
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
