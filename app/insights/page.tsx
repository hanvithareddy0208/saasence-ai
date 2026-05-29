import { SiteShell } from "../../components/site-shell";
import { CTASection, PageHeader } from "../../components/page-sections";

export default function InsightsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Insights"
        title="Use the AI Insights page"
        description="The main AI recommendation workflow now lives at /ai-insights for the project review structure."
        action={{ href: "/ai-insights", label: "Open AI Insights" }}
      />
      <CTASection />
    </SiteShell>
  );
}
