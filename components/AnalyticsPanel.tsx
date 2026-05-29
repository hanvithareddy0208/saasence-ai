"use client";

import { useEffect, useState } from "react";
import { categoryTotals, currencyFrom, highestCostSubscriptions, totalMonthlySpend } from "./subscription-analytics";
import { loadStoredSubscriptions } from "./subscription-store";
import type { Subscription } from "./subscription-store";
import { StatCard } from "./page-sections";

function Bars({ values }: { values: Array<{ label: string; value: number }> }) {
  const max = Math.max(...values.map((item) => item.value), 1);
  return (
    <div className="mt-5 space-y-3">
      {values.map((item) => (
        <div key={item.label}>
          <div className="flex justify-between text-sm text-[#cdd8d0]">
            <span>{item.label}</span>
            <span>{Math.round(item.value).toLocaleString()}</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-[linear-gradient(90deg,#78ffd6,#ffb84d)]" style={{ width: `${Math.max(8, (item.value / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPanel() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  useEffect(() => {
    function load() {
      setSubscriptions(loadStoredSubscriptions());
    }

    const timer = window.setTimeout(load, 0);
    window.addEventListener("saasense-subs-updated", load);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("saasense-subs-updated", load);
    };
  }, []);

  const monthly = totalMonthlySpend(subscriptions);
  const currency = currencyFrom(subscriptions);
  const categories = Object.entries(categoryTotals(subscriptions)).map(([label, value]) => ({ label, value }));
  const top = highestCostSubscriptions(subscriptions);

  if (subscriptions.length === 0) {
    return (
      <div className="rounded-lg border border-[#78ffd6]/20 bg-[#78ffd6]/10 p-6 text-center">
        <p className="text-lg font-bold text-white">No analytics yet</p>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#dce8df]">Add subscriptions to generate spending analytics.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Monthly Spend" value={`${currency} ${Math.round(monthly).toLocaleString()}`} helper="Normalized by billing cycle" />
        <StatCard label="Yearly Estimate" value={`${currency} ${Math.round(monthly * 12).toLocaleString()}`} helper="Projected" />
        <StatCard label="Tracked Services" value={String(subscriptions.length)} helper="User subscriptions" />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
          <h2 className="text-xl font-bold text-white">Category Distribution</h2>
          <Bars values={categories} />
        </div>
        <div className="rounded-lg border border-white/10 bg-[#091310]/80 p-6">
          <h2 className="text-xl font-bold text-white">Highest Cost Subscriptions</h2>
          <div className="mt-5 space-y-3">
            {top.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg bg-white/[0.06] px-4 py-3 text-sm text-[#dce8df]">
                <span>{item.software}</span>
                <span className="font-bold text-white">{item.cost}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
