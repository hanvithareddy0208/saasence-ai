import { SiteShell } from "../../components/site-shell";
import { CTASection, PageBody, PageHeader } from "../../components/page-sections";

const sections = [
  {
    title: "Subscription Tracking",
    text: "Track every subscription from one dashboard.",
    label: "Tracker preview",
    rows: ["ChatGPT - Rs. 1,999 - Monthly", "Canva - Rs. 499 - Monthly", "Netflix - Rs. 649 - Monthly"],
    metric: "3 active",
  },
  {
    title: "Renewal Alerts",
    text: "Get alerts before payments are deducted.",
    label: "Notification preview",
    rows: ["Canva renews in 4 days", "ChatGPT renews in 9 days", "Netflix renews in 14 days"],
    metric: "30-day window",
  },
  {
    title: "Spending Analytics",
    text: "Visualize where your money goes.",
    label: "Spend preview",
    rows: ["AI tools: Rs. 1,999", "Entertainment: Rs. 649", "Design: Rs. 499"],
    metric: "Rs. 3,147",
  },
  {
    title: "AI Recommendations",
    text: "AI finds subscriptions you can review, downgrade, or cancel.",
    label: "Recommendation preview",
    rows: ["Review duplicate design tools", "Move yearly billing for savings", "Cancel inactive seats"],
    metric: "12% saving",
  },
  {
    title: "Reports",
    text: "Generate monthly and yearly reports.",
    label: "Report preview",
    rows: ["Monthly spend summary", "Category breakdown", "Renewal timeline"],
    metric: "PDF ready",
  },
];

export default function FeaturesPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Features"
        title="Everything You Need To Manage Subscriptions"
        description="A complete subscription workspace with tracking, alerts, spending analytics, AI recommendations, and reports."
        action={{ href: "/register", label: "Get Started" }}
      />
      <PageBody>
        <div className="grid gap-6">
          {sections.map(({ title, text, label, rows, metric }) => (
            <div key={title} className="grid gap-5 rounded-lg border border-white/10 bg-white/[0.06] p-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h2 className="text-2xl font-bold text-white">{title}</h2>
                <p className="mt-3 text-base leading-8 text-[#cdd8d0]">{text}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#091310]/80 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#78ffd6]">{label}</p>
                  <span className="rounded-full bg-[#78ffd6]/15 px-3 py-1 text-xs font-bold text-[#78ffd6]">{metric}</span>
                </div>
                <div className="mt-4 space-y-3">
                  {rows.map((row) => (
                    <div key={row} className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.06] px-4 py-3 text-sm text-[#dce8df]">
                      <span>{row}</span>
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#78ffd6]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </PageBody>
      <CTASection />
    </SiteShell>
  );
}
