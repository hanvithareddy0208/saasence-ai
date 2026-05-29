import { Breadcrumbs, PageBody, PageHeader, StatCard } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";

const summary = [["Monthly Spend", "Rs. 2,840", "-12% vs last month"], ["Yearly Spend", "Rs. 34,080", "Projected"], ["Savings", "Rs. 1,200", "AI detected"]];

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
      <PageHeader
        eyebrow="Analytics"
        title="Spending Summary"
        description="Visualize monthly expenses, category distribution, and subscription trends."
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "Analytics" }]} />
        <div className="grid gap-4 md:grid-cols-3">
          {summary.map(([label, value, helper]) => <StatCard key={label} label={label} value={value} helper={helper} />)}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Chart title="Monthly Expenses" />
          <Chart title="Category Distribution" />
          <Chart title="Subscription Trends" />
        </div>
      </PageBody>
    </SiteShell>
  );
}
