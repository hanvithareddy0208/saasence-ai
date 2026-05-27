import { SiteShell } from "../../components/site-shell";

export default function InsightsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-4xl px-6 py-14 text-center lg:px-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Insights</p>
        <h1 className="mt-4 text-4xl font-bold text-white">Use the AI Insights page</h1>
        <p className="mt-4 text-slate-200">The main AI recommendation workflow now lives at /ai-insights for the project review structure.</p>
      </section>
    </SiteShell>
  );
}
