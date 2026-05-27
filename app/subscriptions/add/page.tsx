import { SiteShell } from "../../../components/site-shell";

export default function AddSubscriptionPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-3xl px-6 py-10 lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8">
          <h1 className="text-3xl font-bold text-white">Add Subscription</h1>
          <form className="mt-6 grid gap-4">
            {["Service Name", "Category", "Price", "Billing Cycle", "Renewal Date", "Description"].map((field) => (
              <div key={field}>
                <label className="mb-2 block text-sm text-slate-200">{field}</label>
                <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
              </div>
            ))}
            <button type="button" className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950">Add Subscription</button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}
