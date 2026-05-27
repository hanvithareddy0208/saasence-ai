import { SiteShell } from "../../components/site-shell";

const solutions = [
  ["Individual Users", ["Track personal subscriptions", "Save money", "Avoid unnecessary renewals"]],
  ["Students", ["Manage educational subscriptions", "Track learning tools"]],
  ["Freelancers", ["Track business tools", "Control software costs"]],
  ["Small Businesses", ["Manage team subscriptions", "Monitor expenses"]],
];

export default function SolutionsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Solutions</p>
        <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Built for every subscription user</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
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
      </section>
    </SiteShell>
  );
}
