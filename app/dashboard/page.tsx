import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";
import LiveDashboard from "../../components/LiveDashboard";

export default function DashboardPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Dashboard"
        title="Good Morning, Hanvitha"
        description="Here is your subscription spending, renewal activity, and AI savings summary."
        action={{ href: "/subscriptions/add", label: "Add Subscription" }}
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Dashboard" }]} />
        <LiveDashboard />
      </PageBody>
    </SiteShell>
  );
}
