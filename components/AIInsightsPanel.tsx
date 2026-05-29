"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { defaultSettings, loadSettings } from "./settings-store";
import { loadStoredSubscriptions, parseSubscriptionCost } from "./subscription-store";
import type { Subscription } from "./subscription-store";

const questions = ["How much do I spend monthly?", "Which subscriptions can I cancel?", "Where can I save money?"];

function daysUntil(date: string) {
  const time = Date.parse(date);
  if (Number.isNaN(time)) return null;
  return Math.ceil((time - Date.now()) / (1000 * 60 * 60 * 24));
}

function generateInsights(subscriptions: Subscription[]) {
  const insights: string[] = [];
  const total = subscriptions.reduce((sum, item) => sum + parseSubscriptionCost(item.cost), 0);
  const expensive = [...subscriptions].sort((a, b) => parseSubscriptionCost(b.cost) - parseSubscriptionCost(a.cost))[0];
  const soon = subscriptions
    .map((item) => ({ item, days: daysUntil(item.renewal) }))
    .filter((entry): entry is { item: Subscription; days: number } => entry.days !== null)
    .sort((a, b) => a.days - b.days);

  if (total > 0) insights.push(`Your tracked monthly spend is around Rs. ${Math.round(total).toLocaleString()}.`);
  if (expensive) insights.push(`${expensive.software} is the highest-cost subscription at ${expensive.cost}. Review usage before renewing.`);
  if (soon[0]) insights.push(`${soon[0].item.software} renews in ${soon[0].days} day(s). Add a reminder or decide now.`);

  const categories = subscriptions.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  Object.entries(categories).forEach(([category, count]) => {
    if (count > 1) insights.push(`You have ${count} subscriptions in ${category}. Compare them for overlapping value.`);
  });

  return insights.length ? insights : ["Add subscriptions to generate AI spending, renewal, and cancellation insights."];
}

export default function AIInsightsPanel() {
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

  const insights = settings.aiRecommendations ? generateInsights(subscriptions) : ["AI recommendations are turned off in Settings."];

  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white">AI Analysis</h2>
          <span className="rounded-full bg-[#78ffd6]/15 px-3 py-1 text-xs font-bold text-[#78ffd6]">
            User data
          </span>
        </div>
        {subscriptions.length === 0 ? (
          <div className="mt-4 rounded-lg bg-[#07100f] p-5 text-center">
            <p className="font-bold text-white">No insights yet</p>
            <p className="mt-2 text-sm leading-7 text-[#dce8df]">AI insights will appear only after the user adds subscription details.</p>
            <Link href="/subscriptions/add" className="mt-5 inline-flex rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f]">
              Add Subscription
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {insights.map((item) => (
              <p key={item} className="rounded-lg bg-[#07100f] p-4 text-sm leading-7 text-[#dce8df]">{item}</p>
            ))}
          </div>
        )}
      </div>
      <div className="rounded-lg border border-white/10 bg-[#091310]/80 p-6">
        <h2 className="text-2xl font-bold text-white">AI Chat Assistant</h2>
        <div className="mt-5 space-y-3">
          {questions.map((question) => (
            <button key={question} className="block w-full rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-left text-sm text-[#dce8df] hover:border-[#78ffd6]/50">{question}</button>
          ))}
        </div>
        <div className="mt-6 rounded-lg bg-[#78ffd6]/10 p-4 text-sm leading-7 text-[#d7fff2]">
          SaaSence AI reads only the subscriptions saved by the user and turns them into spend, renewal, and savings recommendations.
        </div>
      </div>
    </section>
  );
}
