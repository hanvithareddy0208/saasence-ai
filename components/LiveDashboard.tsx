"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { defaultSettings, loadSettings } from "./settings-store";
import { loadStoredSubscriptions, parseSubscriptionCost } from "./subscription-store";
import type { Subscription } from "./subscription-store";
import { StatCard } from "./page-sections";

function daysUntil(date: string) {
  const time = Date.parse(date);
  if (Number.isNaN(time)) return null;
  return Math.ceil((time - Date.now()) / (1000 * 60 * 60 * 24));
}

function currencyFrom(subscriptions: Subscription[]) {
  return subscriptions[0]?.cost.replace(/[0-9,.\s]/g, "") || "Rs. ";
}

function makeSuggestions(subscriptions: Subscription[]) {
  const suggestions: string[] = [];
  const soon = subscriptions
    .map((item) => ({ item, days: daysUntil(item.renewal) }))
    .filter((entry): entry is { item: Subscription; days: number } => entry.days !== null)
    .sort((a, b) => a.days - b.days);

  const expensive = [...subscriptions].sort((a, b) => parseSubscriptionCost(b.cost) - parseSubscriptionCost(a.cost))[0];
  const categoryCounts = subscriptions.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const crowdedCategory = Object.entries(categoryCounts).find(([, count]) => count > 1);

  if (soon[0]) suggestions.push(`${soon[0].item.software} renews in ${soon[0].days} day(s). Review it before billing.`);
  if (expensive) suggestions.push(`${expensive.software} is your highest spend at ${expensive.cost}. Check if yearly billing or downgrade saves money.`);
  if (crowdedCategory) suggestions.push(`You have ${crowdedCategory[1]} ${crowdedCategory[0]} subscriptions. Compare overlap before renewing.`);

  return suggestions.length > 0 ? suggestions : ["Add subscriptions to generate renewal, savings, and overlap recommendations."];
}

export default function LiveDashboard() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    function load() {
      const stored = loadStoredSubscriptions();
      setSubscriptions(stored);
      setSettings(loadSettings());
    }

    const timer = window.setTimeout(load, 0);
    window.addEventListener("saasense-subs-updated", load);
    window.addEventListener("saasense-settings-updated", load);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("saasense-subs-updated", load);
      window.removeEventListener("saasense-settings-updated", load);
    };
  }, []);

  const totalCost = subscriptions.reduce((sum, item) => sum + parseSubscriptionCost(item.cost), 0);
  const upcoming = subscriptions
    .map((item) => ({ item, days: daysUntil(item.renewal) }))
    .filter((entry): entry is { item: Subscription; days: number } => entry.days !== null && entry.days <= settings.reminderDays)
    .sort((a, b) => a.days - b.days);
  const savings = Math.round(totalCost * 0.12);
  const currency = currencyFrom(subscriptions);
  const suggestions = settings.aiRecommendations ? makeSuggestions(subscriptions) : ["AI recommendations are turned off in Settings."];
  const bars = subscriptions.slice(0, 6).map((item) => Math.max(20, Math.min(96, Math.round((parseSubscriptionCost(item.cost) / Math.max(totalCost, 1)) * 240))));

  return (
    <>
      {subscriptions.length === 0 && (
        <div className="mb-6 rounded-lg border border-[#78ffd6]/20 bg-[#78ffd6]/10 p-6 text-center">
          <p className="text-lg font-bold text-white">No subscription data yet</p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#dce8df]">
            Dashboard details will appear only after the user adds a subscription.
          </p>
          <Link href="/subscriptions/add" className="mt-5 inline-flex rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f]">
            Add Subscription
          </Link>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total Subscriptions" value={String(subscriptions.length)} helper="User data" />
        <StatCard label="Monthly Cost" value={totalCost ? `${currency}${Math.round(totalCost).toLocaleString()}` : "-"} helper="Tracked spend" />
        <StatCard label="Upcoming Renewals" value={String(upcoming.length)} helper={upcoming[0] ? `Next in ${upcoming[0].days} day(s)` : `None in ${settings.reminderDays} days`} />
        <StatCard label="Potential Savings" value={totalCost ? `${currency}${savings.toLocaleString()}` : "-"} helper="AI estimated" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg border border-white/10 bg-[#091310]/80 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Spending Chart</h2>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">Monthly</span>
          </div>
          <div className="mt-5 grid h-56 grid-cols-6 items-end gap-3">
            {(bars.length ? bars : [2, 2, 2]).map((height, index) => (
              <div key={index} className="rounded-t bg-[linear-gradient(180deg,#78ffd6,#ffb84d)]" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
          <h2 className="text-xl font-bold text-white">AI Suggestions Widget</h2>
          <div className="mt-4 space-y-3 text-sm text-[#dce8df]">
            {suggestions.map((item) => (
              <p key={item} className="rounded-lg bg-[#07100f] p-4">{item}</p>
            ))}
          </div>
          <Link href="/ai-insights" className="mt-5 inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-bold text-white hover:bg-white/[0.08]">View AI Insights</Link>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
          <h2 className="text-xl font-bold text-white">Recent Subscriptions</h2>
          <div className="mt-4 space-y-3">
            {subscriptions.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg bg-[#07100f] px-4 py-3 text-sm text-[#dce8df]">
                <span>{item.software} - {item.category}</span><span>{item.cost}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
          <h2 className="text-xl font-bold text-white">Upcoming Renewals</h2>
          <div className="mt-4 space-y-3 text-sm text-[#dce8df]">
            {(upcoming.length ? upcoming : subscriptions.slice(0, 3).map((item) => ({ item, days: null }))).map(({ item, days }) => (
              <p key={item.id} className="rounded-lg bg-[#07100f] px-4 py-3">
                {item.software} {days === null ? "renewal date needs review" : `renews in ${days} day(s)`}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
