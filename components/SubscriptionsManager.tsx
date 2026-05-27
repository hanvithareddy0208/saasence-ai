"use client";

import { useState } from "react";

type Sub = {
  software: string;
  cost: string;
  users: number;
  renewal: string;
};

export default function SubscriptionsManager({ initial = [] as Sub[] }: { initial?: Sub[] }) {
  const [subs, setSubs] = useState<Sub[]>(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem("saasense-subs") : null;
      return raw ? JSON.parse(raw) : initial || [];
    } catch {
      return initial || [];
    }
  });
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Sub>({ software: "", cost: "", users: 1, renewal: "" });

  function persist(next: Sub[]) {
    try {
      window.localStorage.setItem("saasense-subs", JSON.stringify(next));
      window.dispatchEvent(new Event("saasense-subs-updated"));
    } catch {}
  }

  function add() {
    if (!form.software) return;
    const next = [form, ...subs];
    setSubs(next);
    persist(next);
    setForm({ software: "", cost: "", users: 1, renewal: "" });
    setEditing(false);
  }

  function remove(index: number) {
    const next = subs.filter((_, currentIndex) => currentIndex !== index);
    setSubs(next);
    persist(next);
  }

  const formFields = (
    <div className="mt-4 grid gap-2 rounded-lg border border-white/10 bg-white/5 p-4">
      <p className="text-xs text-slate-400">Tip: Enter the product name, monthly cost, active seats, and next renewal date.</p>
      <input placeholder="Software (e.g. Slack)" value={form.software} onChange={(event) => setForm({ ...form, software: event.target.value })} className="rounded border bg-transparent px-3 py-2" />
      <input placeholder="Cost (e.g. Rs. 5,000)" value={form.cost} onChange={(event) => setForm({ ...form, cost: event.target.value })} className="rounded border bg-transparent px-3 py-2" />
      <input placeholder="Users (e.g. 12)" type="number" value={form.users} onChange={(event) => setForm({ ...form, users: Number(event.target.value) })} className="rounded border bg-transparent px-3 py-2" />
      <input placeholder="Renewal (e.g. 2026-06-02 or Monthly)" value={form.renewal} onChange={(event) => setForm({ ...form, renewal: event.target.value })} className="rounded border bg-transparent px-3 py-2" />
      <div className="flex justify-end">
        <button onClick={add} className="rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-slate-900">Create</button>
      </div>
    </div>
  );

  if (subs.length === 0) {
    return (
      <div className="rounded-[12px] border border-white/10 bg-white/5 p-8 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Subscriptions</p>
        <h3 className="mt-4 text-2xl font-semibold text-white">No subscriptions yet</h3>
        <p className="mt-2 text-sm text-slate-200">You have not added any subscriptions for this account. Add your tools so SaaSence can track renewals and usage.</p>
        <div className="mt-6 flex justify-center">
          <button onClick={() => setEditing(true)} className="rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-slate-900">Add your first subscription</button>
        </div>
        {editing && formFields}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Subscriptions</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Previously added</h2>
        </div>
        <button onClick={() => setEditing((value) => !value)} className="rounded-full border px-3 py-2 text-sm font-semibold">
          {editing ? "Cancel" : "Add new"}
        </button>
      </div>
      {editing && formFields}
      <div className="mt-5 overflow-hidden rounded-[22px] border border-white/10">
        <div className="grid grid-cols-[1.3fr_0.8fr_0.6fr_1fr] bg-white/5 px-4 py-3 text-sm text-slate-200">
          <span>Software</span><span>Cost</span><span>Users</span><span>Renewal</span>
        </div>
        {subs.map((item, index) => (
          <div key={item.software + item.renewal + index} className="group grid grid-cols-[1.3fr_0.8fr_0.6fr_1fr] border-t border-white/10 px-4 py-3 text-sm text-slate-100">
            <span>{item.software}</span><span>{item.cost}</span><span>{item.users}</span>
            <span className="flex items-center justify-between">
              <span>{item.renewal}</span>
              <button onClick={() => remove(index)} className="ml-2 rounded px-2 py-1 text-xs text-rose-300 opacity-0 group-hover:opacity-100">Remove</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
