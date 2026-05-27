import { SiteShell } from "../../components/site-shell";

const examples = [
  "Spotify unused for 30 days",
  "Canva and Adobe have overlapping features",
  "Switching to yearly plan can save Rs. 1200",
];
const questions = ["How much do I spend monthly?", "Which subscriptions can I cancel?", "Where can I save money?"];

export default function AIInsightsPage() {
  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Unique Feature</p>
          <h1 className="mt-3 text-4xl font-bold text-white">AI Insights</h1>
          <h2 className="mt-8 text-xl font-semibold text-white">AI Analysis</h2>
          <div className="mt-4 space-y-3">
            {examples.map((item) => (
              <p key={item} className="rounded-2xl bg-slate-950/70 p-4 text-sm text-slate-100">{item}</p>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
          <h2 className="text-2xl font-semibold text-white">AI Chat Assistant</h2>
          <div className="mt-5 space-y-3">
            {questions.map((question) => (
              <button key={question} className="block w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-100">{question}</button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-100">Ask a question and SaaSence AI will explain spending, cancellation options, and possible savings.</div>
        </div>
      </section>
    </SiteShell>
  );
}
