"use client";

import React, { useEffect, useState } from "react";

type Insight = {
  title: string;
  summary: string;
  impact?: string;
};
type SubscriptionInsightSource = { software: string; cost: string; renewal: string };

export default function InsightsManager({ initial = [] as Insight[] }: { initial?: Insight[] }) {
  const [manual, setManual] = useState<Insight[]>(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem("saasense-insights") : null;
      return raw ? JSON.parse(raw) : initial || [];
    } catch {
      return initial || [];
    }
  });
  const [items, setItems] = useState<Insight[]>(initial);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Insight>({ title: "", summary: "", impact: "" });

  function add() {
    if (!form.title) return;
    const next = [form, ...manual];
    setManual(next);
    try {
      window.localStorage.setItem("saasense-insights", JSON.stringify(next));
    } catch {}
    setForm({ title: "", summary: "", impact: "" });
    setEditing(false);
  }

  function loadFromSubscriptions(subs: SubscriptionInsightSource[]) {
    const derived: Insight[] = [];
    const now = Date.now();
    subs.forEach((s) => {
      const r = Date.parse(s.renewal);
      if (!isNaN(r)) {
        const days = Math.ceil((r - now) / (1000 * 60 * 60 * 24));
        if (days <= 30) {
          derived.push({ title: `Renewal soon: ${s.software}`, summary: `Next renewal in ${days} day(s).`, impact: "Review plan" });
        }
      }
      const costNum = Number(String(s.cost).replace(/[^0-9.]/g, "")) || 0;
      if (costNum > 10000) {
        derived.push({ title: `High spend: ${s.software}`, summary: `This subscription costs ${s.cost}. Consider negotiating or downgrading.`, impact: `Save approx ${Math.round(costNum * 0.05)}` });
      }
    });
    return derived;
  }

  useEffect(() => {
    function load() {
      // load subscriptions and derive insights
      try {
        const rawSubs = window.localStorage.getItem("saasense-subs");
        const subs = rawSubs ? JSON.parse(rawSubs) : [];
        const derived = loadFromSubscriptions(subs);
        const merged = [...manual, ...derived];
        setItems(merged);
      } catch {
        setItems(manual);
      }
    }

    function onSubs() {
      load();
    }

    load();
    window.addEventListener("saasense-subs-updated", onSubs);
    return () => window.removeEventListener("saasense-subs-updated", onSubs);
  }, [manual]);

  return (
    <div>
      {items.length === 0 ? (
        <div className="rounded-[12px] border border-white/10 bg-white/5 p-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Insights</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">No insights yet</h3>
          <p className="mt-2 text-sm text-slate-200">Insights will show here after you add subscriptions. You can also add manual notes.</p>
          <div className="mt-6 flex justify-center">
            <button onClick={() => setEditing(true)} className="rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-slate-900">Add an insight</button>
          </div>

          {editing && (
            <div className="mt-6 grid gap-2 rounded-lg border border-white/10 bg-white/5 p-4">
              <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded px-3 py-2 bg-transparent border" />
              <input placeholder="Summary" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="rounded px-3 py-2 bg-transparent border" />
              <input placeholder="Impact (optional)" value={form.impact} onChange={(e) => setForm({ ...form, impact: e.target.value })} className="rounded px-3 py-2 bg-transparent border" />
              <div className="flex justify-end">
                <button onClick={add} className="rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-slate-900">Create</button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Insights</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Insights</h2>
            </div>
            <div>
              <button onClick={() => setEditing((v) => !v)} className="rounded-full border px-3 py-2 text-sm font-semibold">{editing ? "Cancel" : "Add new"}</button>
            </div>
          </div>

          {editing && (
            <div className="mt-4 grid gap-2 rounded-lg border border-white/10 bg-white/5 p-4">
              <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded px-3 py-2 bg-transparent border" />
              <input placeholder="Summary" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="rounded px-3 py-2 bg-transparent border" />
              <input placeholder="Impact (optional)" value={form.impact} onChange={(e) => setForm({ ...form, impact: e.target.value })} className="rounded px-3 py-2 bg-transparent border" />
              <div className="flex justify-end">
                <button onClick={add} className="rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-slate-900">Create</button>
              </div>
            </div>
          )}

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {items.map((it) => (
              <div key={it.title} className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
                <p className="text-lg font-semibold text-white">{it.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-100">{it.summary}</p>
                {it.impact && <p className="mt-4 rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-200">{it.impact}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
