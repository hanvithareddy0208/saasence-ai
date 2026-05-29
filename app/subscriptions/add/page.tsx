import { Breadcrumbs, PageBody, PageHeader } from "../../../components/page-sections";
import { SiteShell } from "../../../components/site-shell";
import AddSubscriptionForm from "../../../components/AddSubscriptionForm";

export default function AddSubscriptionPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Add Subscription"
        title="Add a new service to your tracker"
        description="Capture category, billing cycle, renewal date, and description so SaaSence can monitor it."
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "Subscriptions", href: "/subscriptions" }, { label: "Add Subscription" }]} />
        <AddSubscriptionForm />
      </PageBody>
    </SiteShell>
  );
}
