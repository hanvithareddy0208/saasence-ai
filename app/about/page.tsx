import { SiteShell } from "../../components/site-shell";
import { CTASection, PageBody, PageHeader } from "../../components/page-sections";

const values = ["Transparency", "Simplicity", "Security"];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="About"
        title="Company Story"
        description="SaaSence AI helps people and teams understand where subscription money goes, which tools are useful, and which payments can be optimized."
      />
      <PageBody>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold text-white">Mission</h2>
            <p className="mt-3 text-slate-200">Help users control subscription spending with clear tracking, reminders, and AI guidance.</p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold text-white">Vision</h2>
            <p className="mt-3 text-slate-200">Become the world&apos;s smartest subscription assistant.</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <div key={value} className="rounded-[24px] border border-cyan-200/20 bg-slate-950/70 p-5 text-xl font-semibold text-white">{value}</div>
          ))}
        </div>
      </PageBody>
      <CTASection />
    </SiteShell>
  );
}
