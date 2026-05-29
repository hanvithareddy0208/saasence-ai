import AnalyticsPanel from "../../components/AnalyticsPanel";
import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";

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
        <AnalyticsPanel />
      </PageBody>
    </SiteShell>
  );
}
