import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";
import SubscriptionsTable from "../../components/SubscriptionsTable";

export default function SubscriptionsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Subscriptions"
        title="Manage Your Subscriptions"
        description="Search, filter, review, edit, and add subscriptions from one organized table."
        action={{ href: "/subscriptions/add", label: "Add Subscription" }}
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "Subscriptions" }]} />
        <SubscriptionsTable />
      </PageBody>
    </SiteShell>
  );
}
