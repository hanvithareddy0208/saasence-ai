import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";
import AIInsightsPanel from "../../components/AIInsightsPanel";

export default function AIInsightsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Unique Feature"
        title="AI Insights"
        description="Use AI analysis and a guided assistant to understand spending, cancellations, and savings opportunities."
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "AI Insights" }]} />
        <AIInsightsPanel />
      </PageBody>
    </SiteShell>
  );
}
