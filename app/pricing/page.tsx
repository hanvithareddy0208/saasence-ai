import { SiteShell } from "../../components/site-shell";
import { CTASection, PageBody, PageHeader } from "../../components/page-sections";

const plans = [
  ["Free", "Rs. 0/month", ["5 subscriptions", "Basic reminders"]],
  ["Pro", "Rs. 199/month", ["Unlimited subscriptions", "AI insights", "Reports"]],
  ["Business", "Rs. 599/month", ["Team accounts", "Analytics", "Admin dashboard"]],
];

export default function PricingPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Pricing"
        title="Simple Pricing For Everyone"
        description="Pick a plan based on how many subscriptions, reports, and team controls you need."
      />
      <PageBody>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map(([name, price, features]) => (
            <div key={name as string} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-bold text-white">{name}</h2>
              <p className="mt-3 text-3xl font-bold text-cyan-100">{price}</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {(features as string[]).map((feature) => (
                  <li key={feature}>- {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 overflow-hidden rounded-[24px] border border-white/10">
          <div className="grid grid-cols-4 bg-white/10 px-4 py-3 text-sm font-semibold text-white">
            <span>Feature</span><span>Free</span><span>Pro</span><span>Business</span>
          </div>
          {["Subscription limit", "AI insights", "Reports", "Team accounts"].map((row) => (
            <div key={row} className="grid grid-cols-4 border-t border-white/10 px-4 py-3 text-sm text-slate-200">
              <span>{row}</span><span>Basic</span><span>Included</span><span>Advanced</span>
            </div>
          ))}
        </div>
      </PageBody>
      <CTASection />
    </SiteShell>
  );
}
