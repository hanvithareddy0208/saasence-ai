import { SiteShell } from "../../components/site-shell";

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-14 lg:grid-cols-[1fr_0.9fr] lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Contact</p>
          <h1 className="mt-4 text-4xl font-bold text-white">Send Message</h1>
          <form className="mt-8 space-y-4">
            {["Name", "Email", "Subject"].map((field) => (
              <div key={field}>
                <label className="mb-2 block text-sm text-slate-200">{field}</label>
                <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
              </div>
            ))}
            <div>
              <label className="mb-2 block text-sm text-slate-200">Message</label>
              <textarea rows={6} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </div>
            <button type="button" className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950">Send Message</button>
          </form>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Contact Information</h2>
          <div className="mt-6 space-y-4 text-slate-200">
            <p><span className="font-semibold text-white">Email:</span> hello@saasence.ai</p>
            <p><span className="font-semibold text-white">Phone:</span> +91 98765 43210</p>
            <p><span className="font-semibold text-white">Office Address:</span> Hyderabad, Telangana, India</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
