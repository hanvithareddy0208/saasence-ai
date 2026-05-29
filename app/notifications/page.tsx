import { Breadcrumbs, PageBody, PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";

export default function NotificationsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Notifications"
        title="Renewal and payment alerts"
        description="See upcoming renewals, failed payment warnings, and expired subscription reminders."
      />
      <PageBody>
        <Breadcrumbs items={[{ label: "Dashboard", href: "/dashboard" }, { label: "Notifications" }]} />
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-3xl font-bold text-white">Renewal Alerts</h2>
            <div className="mt-5 space-y-3 text-sm text-slate-100">
              {["Netflix renews tomorrow", "ChatGPT renews in 3 days", "Canva renews in 7 days"].map((item) => (
                <p key={item} className="rounded-2xl bg-slate-950/70 p-4">{item}</p>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-3xl font-bold text-white">Payment Alerts</h2>
            <div className="mt-5 space-y-3 text-sm text-slate-100">
              <p className="rounded-2xl bg-slate-950/70 p-4">Failed payments</p>
              <p className="rounded-2xl bg-slate-950/70 p-4">Expired subscriptions</p>
            </div>
          </div>
        </section>
      </PageBody>
    </SiteShell>
  );
}
