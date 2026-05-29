"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { applyCurrency, loadSettings } from "./settings-store";
import { detectStatus, loadStoredSubscriptions, saveStoredSubscriptions } from "./subscription-store";
import type { Subscription } from "./subscription-store";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-emerald-400/15 text-emerald-200",
    Review: "bg-amber-400/15 text-amber-200",
    Expired: "bg-rose-400/15 text-rose-200",
  };
  return <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${styles[status] || styles.Active}`}>{status}</span>;
}

export default function SubscriptionsTable() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [editing, setEditing] = useState<Subscription | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [cycle, setCycle] = useState("All");

  function load() {
    const stored = loadStoredSubscriptions();
    setSubscriptions(stored);
  }

  useEffect(() => {
    const timer = window.setTimeout(load, 0);
    window.addEventListener("saasense-subs-updated", load);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("saasense-subs-updated", load);
    };
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(subscriptions.map((item) => item.category)))], [subscriptions]);
  const statuses = useMemo(() => ["All", ...Array.from(new Set(subscriptions.map((item) => item.status)))], [subscriptions]);
  const cycles = useMemo(() => ["All", ...Array.from(new Set(subscriptions.map((item) => item.cycle)))], [subscriptions]);

  const filtered = subscriptions.filter((item) => {
    const matchesSearch = [item.software, item.category, item.description].join(" ").toLowerCase().includes(search.toLowerCase());
    return matchesSearch
      && (category === "All" || item.category === category)
      && (status === "All" || item.status === status)
      && (cycle === "All" || item.cycle === cycle);
  });

  function remove(id: string) {
    const next = loadStoredSubscriptions().filter((item) => item.id !== id);
    saveStoredSubscriptions(next);
    if (editing?.id === id) setEditing(null);
  }

  function updateEditing(field: keyof Subscription, value: string | number) {
    setEditing((current) => current ? { ...current, [field]: value } : current);
  }

  function saveEdit() {
    if (!editing) return;
    const settings = loadSettings();
    const next = loadStoredSubscriptions().map((item) => {
      if (item.id !== editing.id) return item;
      return {
        ...editing,
        cost: applyCurrency(editing.cost, settings.currency),
        status: detectStatus(editing.renewal),
        users: Number(editing.users) || 1,
      };
    });
    saveStoredSubscriptions(next);
    setEditing(null);
  }

  return (
    <>
      {subscriptions.length === 0 && (
        <div className="mb-6 rounded-lg border border-[#78ffd6]/20 bg-[#78ffd6]/10 p-6 text-center">
          <p className="text-lg font-bold text-white">No subscriptions added yet</p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#dce8df]">
            Subscription details will appear here only after the user adds them.
          </p>
          <Link href="/subscriptions/add" className="mt-5 inline-flex rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f]">
            Add Subscription
          </Link>
        </div>
      )}

      {subscriptions.length > 0 && (
        <>
          {editing && (
            <div className="mb-6 rounded-lg border border-[#78ffd6]/20 bg-white/[0.06] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#78ffd6]">Edit Subscription</p>
                  <h2 className="mt-2 text-xl font-bold text-white">{editing.software}</h2>
                </div>
                <button onClick={() => setEditing(null)} className="rounded-full border border-white/10 px-3 py-2 text-sm font-bold text-white">Cancel</button>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <input value={editing.software} onChange={(event) => updateEditing("software", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
                <input value={editing.category} onChange={(event) => updateEditing("category", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
                <input value={editing.cost} onChange={(event) => updateEditing("cost", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
                <select value={editing.cycle} onChange={(event) => updateEditing("cycle", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]">
                  {["Monthly", "Yearly", "Quarterly", "One-time"].map((item) => <option key={item}>{item}</option>)}
                </select>
                <input type="date" value={editing.renewal} onChange={(event) => updateEditing("renewal", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
                <input type="number" min="1" value={editing.users} onChange={(event) => updateEditing("users", Number(event.target.value))} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
              </div>
              <textarea value={editing.description || ""} onChange={(event) => updateEditing("description", event.target.value)} rows={3} className="mt-4 w-full resize-none rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
              <button onClick={saveEdit} className="mt-4 rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f]">Save Changes</button>
            </div>
          )}

          <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
            <div className="grid gap-4 md:grid-cols-[1fr_180px_180px_180px]">
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search subscription" className="rounded-lg border border-white/10 bg-[#07100f]/80 px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
              <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white">
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
              <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white">
                {statuses.map((item) => <option key={item}>{item}</option>)}
              </select>
              <select value={cycle} onChange={(event) => setCycle(event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white">
                {cycles.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-white/10 bg-[#091310]/70">
            <div className="sticky top-0 grid min-w-[980px] grid-cols-[1.1fr_1fr_0.8fr_0.9fr_1fr_0.8fr_1fr] bg-[#07100f] px-4 py-3 text-sm font-bold text-white">
              {["Service Name", "Category", "Price", "Billing Cycle", "Renewal Date", "Status", "Actions"].map((heading) => <span key={heading}>{heading}</span>)}
            </div>
            {filtered.map((item) => (
              <div key={item.id} className="grid min-w-[980px] grid-cols-[1.1fr_1fr_0.8fr_0.9fr_1fr_0.8fr_1fr] items-center border-t border-white/10 px-4 py-4 text-sm text-[#dce8df]">
                <span className="font-bold text-white">{item.software}</span>
                <span>{item.category}</span>
                <span>{item.cost}</span>
                <span>{item.cycle}</span>
                <span>{item.renewal || "Not set"}</span>
                <StatusBadge status={item.status} />
                <span className="flex gap-2">
                  <Link href="/ai-insights" className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-[#78ffd6]">Insights</Link>
                  <button onClick={() => setEditing(item)} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-white">Edit</button>
                  <button onClick={() => remove(item.id)} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-rose-200">Delete</button>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
