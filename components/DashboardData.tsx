"use client";

import React, { useEffect, useState } from "react";

type Sub = { software: string; cost: string; users: number; renewal: string };
type Alert = { title: string; detail: string };

function parseCost(cost: string) {
  if (!cost) return 0;
  // remove currency symbols and commas, keep digits and dots
  const cleaned = cost.replace(/[^0-9.]/g, "");
  const n = parseFloat(cleaned || "0");
  return isNaN(n) ? 0 : n;
}

function computeAlerts(list: Sub[]) {
  const out: Alert[] = [];
  const now = Date.now();
  list.forEach((s) => {
    const r = Date.parse(s.renewal);
    if (!isNaN(r)) {
      const days = Math.ceil((r - now) / (1000 * 60 * 60 * 24));
      if (days <= 14) {
        out.push({ title: "Renewal soon", detail: `${s.software} renews in ${days} day(s).` });
      }
    }
  });
  return out;
}

export default function DashboardData() {
  const [subs, setSubs] = useState<Sub[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    function load() {
      try {
        const raw = window.localStorage.getItem("saasense-subs");
        const parsed = raw ? JSON.parse(raw) : [];
        setSubs(parsed || []);
        setAlerts(computeAlerts(parsed || []));
      } catch {
        setSubs([]);
        setAlerts([]);
      }
    }

    function onUpdate() {
      load();
    }

    load();
    window.addEventListener("saasense-subs-updated", onUpdate);
    return () => window.removeEventListener("saasense-subs-updated", onUpdate);
  }, []);

  const toolsActive = subs.length;
  const totalCost = subs.reduce((acc, s) => acc + parseCost(s.cost), 0);
  const users = subs.reduce((acc, s) => acc + (Number(s.users) || 0), 0);
  // simple duplicate detection for potential savings
  const names = subs.map((s) => s.software.toLowerCase());
  const duplicates = names.filter((v, i) => names.indexOf(v) !== i);
  const savings = duplicates.length > 0 ? Math.round(totalCost * 0.1) : 0;

  const currency = subs.length > 0 ? (subs[0].cost.replace(/[0-9,.\s]/g, "") || "₹") : "₹";

  return (
    <>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur">
          <p className="text-sm text-slate-200">Tools active</p>
          <p className="mt-3 text-3xl font-bold text-white">{toolsActive || "—"}</p>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur">
          <p className="text-sm text-slate-200">Monthly spend</p>
          <p className="mt-3 text-3xl font-bold text-white">{totalCost ? `${currency}${Math.round(totalCost).toLocaleString()}` : "—"}</p>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur">
          <p className="text-sm text-slate-200">Active users</p>
          <p className="mt-3 text-3xl font-bold text-white">{users || "—"}</p>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur">
          <p className="text-sm text-slate-200">Savings detected</p>
          <p className="mt-3 text-3xl font-bold text-white">{savings ? `${currency}${savings.toLocaleString()}` : "—"}</p>
        </div>
      </div>

      <div className="mt-8">
        {alerts.length === 0 ? (
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur text-center">
            <p className="text-lg font-semibold text-white">No alerts yet</p>
            <p className="mt-2 text-sm leading-7 text-slate-200">Add subscriptions to surface renewal reminders and alerts.</p>
          </div>
        ) : (
          alerts.map((a) => (
            <div key={a.title} className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-lg font-semibold text-white">{a.title}</p>
              <p className="mt-2 text-sm leading-7 text-slate-200">{a.detail}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}
