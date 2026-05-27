import Link from "next/link";
import { SiteShell } from "../../components/site-shell";

const rows = [
  ["Netflix", "Entertainment", "Rs. 649", "Monthly", "2026-05-28", "Active"],
  ["ChatGPT", "AI Tool", "Rs. 1,999", "Monthly", "2026-05-30", "Active"],
  ["Canva", "Design", "Rs. 499", "Yearly", "2026-06-03", "Review"],
];

export default function SubscriptionsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Subscriptions</p>
            <h1 className="mt-3 text-4xl font-bold text-white">Manage Your Subscriptions</h1>
          </div>
          <Link href="/subscriptions/add" className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950">Add Subscription</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-[1fr_220px_220px_220px]">
          <input placeholder="Search subscription" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
          <select className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white"><option>Category</option></select>
          <select className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white"><option>Status</option></select>
          <select className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white"><option>Monthly/Yearly</option></select>
        </div>
        <div className="mt-8 overflow-x-auto rounded-[24px] border border-white/10">
          <div className="grid min-w-[900px] grid-cols-[1.1fr_1fr_0.8fr_0.9fr_1fr_0.8fr_1fr] bg-white/10 px-4 py-3 text-sm font-semibold text-white">
            {["Service Name", "Category", "Price", "Billing Cycle", "Renewal Date", "Status", "Actions"].map((heading) => <span key={heading}>{heading}</span>)}
          </div>
          {rows.map((row) => (
            <div key={row[0]} className="grid min-w-[900px] grid-cols-[1.1fr_1fr_0.8fr_0.9fr_1fr_0.8fr_1fr] border-t border-white/10 px-4 py-3 text-sm text-slate-100">
              {row.map((cell) => <span key={cell}>{cell}</span>)}
              <span className="flex gap-2 text-cyan-200"><button>Edit</button><button>Delete</button><button>View</button></span>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
