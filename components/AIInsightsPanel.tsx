"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { defaultSettings, loadSettings } from "./settings-store";
import { loadStoredSubscriptions, parseSubscriptionCost } from "./subscription-store";
import type { Subscription } from "./subscription-store";

const questions = [
  "How much do I spend monthly?",
  "Which subscriptions can I cancel?",
  "What is my churn risk?",
  "Where can I save money?",
];

type ChurnSignal = {
  item: Subscription;
  score: number;
  level: "High" | "Medium" | "Low";
  reasons: string[];
  action: string;
};

function daysUntil(date: string) {
  const time = Date.parse(date);
  if (Number.isNaN(time)) return null;
  return Math.ceil((time - Date.now()) / (1000 * 60 * 60 * 24));
}

function currencyFrom(subscriptions: Subscription[]) {
  return subscriptions[0]?.cost.replace(/[0-9,.\s]/g, "") || "Rs. ";
}

function formatMoney(amount: number, subscriptions: Subscription[]) {
  return `${currencyFrom(subscriptions)}${Math.round(amount).toLocaleString()}`;
}

function getUpcoming(subscriptions: Subscription[]) {
  return subscriptions
    .map((item) => ({ item, days: daysUntil(item.renewal) }))
    .filter((entry): entry is { item: Subscription; days: number } => entry.days !== null)
    .sort((a, b) => a.days - b.days);
}

function getCategoryCounts(subscriptions: Subscription[]) {
  return subscriptions.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
}

function generateInsights(subscriptions: Subscription[], settings: typeof defaultSettings) {
  const insights: string[] = [];
  const total = subscriptions.reduce((sum, item) => sum + parseSubscriptionCost(item.cost), 0);
  const expensive = [...subscriptions].sort((a, b) => parseSubscriptionCost(b.cost) - parseSubscriptionCost(a.cost))[0];
  const soon = getUpcoming(subscriptions);
  const categoryCounts = getCategoryCounts(subscriptions);
  const crowdedCategories = Object.entries(categoryCounts).filter(([, count]) => count > 1);

  if (total > 0) insights.push(`Your tracked monthly spend is around ${formatMoney(total, subscriptions)} across ${subscriptions.length} subscription(s).`);
  if (expensive) insights.push(`${expensive.software} is the highest-cost subscription at ${expensive.cost}. Review usage before renewing.`);
  if (soon[0]) insights.push(`${soon[0].item.software} renews in ${soon[0].days} day(s). Decide before your ${settings.reminderDays}-day reminder window closes.`);
  crowdedCategories.forEach(([category, count]) => insights.push(`You have ${count} subscriptions in ${category}. Compare them for overlapping value.`));
  if (total > 0) insights.push(`A practical optimization target is ${formatMoney(total * 0.12, subscriptions)} in monthly savings from downgrades, duplicate removal, or annual billing.`);

  return insights.length ? insights : ["Add subscriptions to generate AI spending, renewal, and cancellation insights."];
}

function scoreChurnRisk(item: Subscription, all: Subscription[]): ChurnSignal {
  const cost = parseSubscriptionCost(item.cost);
  const total = all.reduce((sum, sub) => sum + parseSubscriptionCost(sub.cost), 0);
  const days = daysUntil(item.renewal);
  const categoryCount = getCategoryCounts(all)[item.category] || 0;
  const reasons: string[] = [];
  let score = 20;

  if (days !== null && days <= 7) {
    score += 30;
    reasons.push("renewal is inside the next week");
  } else if (days !== null && days <= 30) {
    score += 18;
    reasons.push("renewal is coming up soon");
  }

  if (total > 0 && cost / total >= 0.25) {
    score += 24;
    reasons.push("large share of total spend");
  } else if (total > 0 && cost / total >= 0.15) {
    score += 14;
    reasons.push("meaningful share of total spend");
  }

  if (categoryCount > 1) {
    score += 16;
    reasons.push(`overlaps with ${categoryCount - 1} other ${item.category} subscription(s)`);
  }

  if (item.status === "Review" || item.status === "Expired") {
    score += 14;
    reasons.push(`${item.status.toLowerCase()} status needs attention`);
  }

  if (item.users <= 1 && cost >= 1000) {
    score += 10;
    reasons.push("high cost for a small user count");
  }

  const bounded = Math.min(96, score);
  const level = bounded >= 70 ? "High" : bounded >= 45 ? "Medium" : "Low";
  const action =
    level === "High"
      ? "Audit owner, usage, and downgrade options before renewal."
      : level === "Medium"
        ? "Check usage and confirm whether the plan still fits."
        : "Keep active, but review during the next planning cycle.";

  return {
    item,
    score: bounded,
    level,
    reasons: reasons.length ? reasons : ["stable cost and renewal profile"],
    action,
  };
}

function answerQuestion(question: string, subscriptions: Subscription[]) {
  if (subscriptions.length === 0) return "Add subscriptions first, then I can answer spend, renewal, churn-risk, and savings questions from your saved data.";

  const query = question.toLowerCase();
  const total = subscriptions.reduce((sum, item) => sum + parseSubscriptionCost(item.cost), 0);
  const risks = subscriptions.map((item) => scoreChurnRisk(item, subscriptions)).sort((a, b) => b.score - a.score);
  const upcoming = getUpcoming(subscriptions);
  const expensive = [...subscriptions].sort((a, b) => parseSubscriptionCost(b.cost) - parseSubscriptionCost(a.cost))[0];
  const crowded = Object.entries(getCategoryCounts(subscriptions)).filter(([, count]) => count > 1);

  if (query.includes("spend") || query.includes("cost") || query.includes("monthly")) {
    return `Your tracked monthly spend is ${formatMoney(total, subscriptions)}. The biggest line item is ${expensive.software} at ${expensive.cost}.`;
  }

  if (query.includes("cancel") || query.includes("save") || query.includes("saving")) {
    const candidate = risks.find((risk) => risk.level !== "Low") || risks[0];
    return `${candidate.item.software} is the first savings candidate because ${candidate.reasons.join(", ")}. Start by checking whether you can downgrade, consolidate, or cancel it.`;
  }

  if (query.includes("churn") || query.includes("risk")) {
    const highRisk = risks.filter((risk) => risk.level === "High");
    return highRisk.length
      ? `${highRisk.length} subscription(s) are high risk: ${highRisk.map((risk) => `${risk.item.software} (${risk.score})`).join(", ")}.`
      : `No high-risk subscriptions right now. The closest watch item is ${risks[0].item.software} with a ${risks[0].level.toLowerCase()} score of ${risks[0].score}.`;
  }

  if (query.includes("renew")) {
    return upcoming[0]
      ? `${upcoming[0].item.software} is the next renewal in ${upcoming[0].days} day(s), followed by ${upcoming[1]?.item.software || "no other dated renewal"}.`
      : "No valid renewal dates are saved yet.";
  }

  if (query.includes("overlap") || query.includes("duplicate")) {
    return crowded.length
      ? `Possible overlap exists in ${crowded.map(([category, count]) => `${category} (${count})`).join(", ")}. Compare feature usage inside those categories.`
      : "I do not see category overlap in the current subscription list.";
  }

  return `I found ${subscriptions.length} subscription(s), ${formatMoney(total, subscriptions)} in monthly spend, and ${risks.filter((risk) => risk.level !== "Low").length} item(s) worth reviewing. Try asking about spend, renewals, churn risk, or savings.`;
}

export default function AIInsightsPanel() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [settings, setSettings] = useState(defaultSettings);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("Ask a question about spend, renewals, churn risk, or savings.");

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

  const insights = settings.aiRecommendations ? generateInsights(subscriptions, settings) : ["AI recommendations are turned off in Settings."];
  const churnSignals = useMemo(
    () => subscriptions.map((item) => scoreChurnRisk(item, subscriptions)).sort((a, b) => b.score - a.score),
    [subscriptions],
  );
  const totalCost = subscriptions.reduce((sum, item) => sum + parseSubscriptionCost(item.cost), 0);
  const highRiskCount = churnSignals.filter((item) => item.level === "High").length;
  const savingsTarget = totalCost * 0.12;

  function askData(nextQuestion: string) {
    setQuestion(nextQuestion);
    setAnswer(answerQuestion(nextQuestion, subscriptions));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    askData(question.trim() || "Give me a subscription health summary");
  }

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
          <p className="text-sm font-bold text-[#a7b8ae]">AI savings target</p>
          <p className="mt-2 text-3xl font-bold text-white">{totalCost ? formatMoney(savingsTarget, subscriptions) : "-"}</p>
          <p className="mt-2 text-sm text-[#dce8df]">Estimated from downgrade and consolidation opportunities.</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
          <p className="text-sm font-bold text-[#a7b8ae]">High churn risk</p>
          <p className="mt-2 text-3xl font-bold text-white">{highRiskCount}</p>
          <p className="mt-2 text-sm text-[#dce8df]">Subscriptions that need attention before renewal.</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
          <p className="text-sm font-bold text-[#a7b8ae]">Data coverage</p>
          <p className="mt-2 text-3xl font-bold text-white">{subscriptions.length}</p>
          <p className="mt-2 text-sm text-[#dce8df]">Saved subscription records powering this analysis.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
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
          <h2 className="text-2xl font-bold text-white">Ask Your Data</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {questions.map((prompt) => (
              <button
                key={prompt}
                onClick={() => askData(prompt)}
                className="min-h-14 rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-left text-sm text-[#dce8df] hover:border-[#78ffd6]/50"
              >
                {prompt}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="min-h-12 flex-1 rounded-lg border border-white/10 bg-[#07100f] px-4 text-sm text-white outline-none placeholder:text-[#7e9187] focus:border-[#78ffd6]/60"
              placeholder="Ask about renewals, overlap, cost, or risk"
            />
            <button className="min-h-12 rounded-lg bg-[#78ffd6] px-5 text-sm font-bold text-[#07100f] hover:bg-[#9dffe4]">
              Ask
            </button>
          </form>
          <div className="mt-5 rounded-lg bg-[#78ffd6]/10 p-4 text-sm leading-7 text-[#d7fff2]">
            {answer}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white">Churn Prediction Queue</h2>
          <span className="rounded-full bg-[#ffb84d]/15 px-3 py-1 text-xs font-bold text-[#ffcf7a]">Heuristic model</span>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {(churnSignals.length ? churnSignals.slice(0, 6) : []).map((risk) => (
            <div key={risk.item.id} className="rounded-lg bg-[#07100f] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-white">{risk.item.software}</p>
                  <p className="mt-1 text-xs font-bold uppercase text-[#a7b8ae]">{risk.level} risk</p>
                </div>
                <span className="rounded-full bg-white/[0.08] px-3 py-1 text-sm font-bold text-[#78ffd6]">{risk.score}</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-white/[0.08]">
                <div className="h-2 rounded-full bg-[linear-gradient(90deg,#78ffd6,#ffb84d)]" style={{ width: `${risk.score}%` }} />
              </div>
              <p className="mt-4 text-sm leading-6 text-[#dce8df]">{risk.reasons.join(", ")}.</p>
              <p className="mt-3 text-sm font-bold text-[#d7fff2]">{risk.action}</p>
            </div>
          ))}
        </div>
        {churnSignals.length === 0 && (
          <p className="mt-5 rounded-lg bg-[#07100f] p-4 text-sm text-[#dce8df]">
            Add subscriptions to generate churn-risk scores.
          </p>
        )}
      </div>
    </section>
  );
}
