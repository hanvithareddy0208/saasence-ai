import { SiteShell } from "../../components/site-shell";
import { CTASection, PageBody, PageHeader } from "../../components/page-sections";

const solutions = [
  ["Individual Users", ["Track personal subscriptions", "Save money", "Avoid unnecessary renewals"]],
  ["Students", ["Manage educational subscriptions", "Track learning tools"]],
  ["Freelancers", ["Track business tools", "Control software costs"]],
  ["Small Businesses", ["Manage team subscriptions", "Monitor expenses"]],
];

export default function SolutionsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Solutions"
        title="Built for every subscription user"
        description="SaaSence AI adapts to personal subscriptions, student tools, freelance software costs, and small business team expenses."
      />
      <PageBody>
        <div className="grid gap-5 md:grid-cols-2">
          {solutions.map(([title, benefits]) => (
            <div key={title as string} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-semibold text-white">{title}</h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {(benefits as string[]).map((benefit) => (
                  <li key={benefit}>- {benefit}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageBody>
      <CTASection />
    </SiteShell>
  );
}
