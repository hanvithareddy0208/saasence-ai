import { SiteShell } from "../../components/site-shell";

export default function NotificationsPage() {
  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-10 lg:grid-cols-2 lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <h1 className="text-3xl font-bold text-white">Renewal Alerts</h1>
          <div className="mt-5 space-y-3 text-sm text-slate-100">
            <p className="rounded-2xl bg-slate-950/70 p-4">Netflix renews tomorrow</p>
            <p className="rounded-2xl bg-slate-950/70 p-4">ChatGPT renews in 3 days</p>
            <p className="rounded-2xl bg-slate-950/70 p-4">Canva renews in 7 days</p>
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
    </SiteShell>
  );
}
