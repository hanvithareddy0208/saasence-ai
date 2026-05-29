import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import SettingsPanel from "../../components/SettingsPanel";
import { SiteShell } from "../../components/site-shell";

export default function SettingsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Settings"
        title="Subscription Settings"
        description="Adjust the preferences that control subscription tracking, reminders, and AI recommendations."
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }]} />
        <SettingsPanel />
      </PageBody>
    </SiteShell>
  );
}
