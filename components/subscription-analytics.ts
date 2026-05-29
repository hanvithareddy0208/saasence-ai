import { parseSubscriptionCost } from "./subscription-store";
import type { Subscription } from "./subscription-store";

export function daysUntil(date: string) {
  const time = Date.parse(date);
  if (Number.isNaN(time)) return null;
  return Math.ceil((time - Date.now()) / (1000 * 60 * 60 * 24));
}

export function currencyFrom(subscriptions: Subscription[], fallback = "Rs.") {
  return subscriptions[0]?.cost.replace(/[0-9,.\s]/g, "").trim() || fallback;
}

export function totalMonthlySpend(subscriptions: Subscription[]) {
  return subscriptions.reduce((sum, item) => {
    const value = parseSubscriptionCost(item.cost);
    if (item.cycle === "Yearly") return sum + value / 12;
    if (item.cycle === "Quarterly") return sum + value / 3;
    if (item.cycle === "One-time") return sum;
    return sum + value;
  }, 0);
}

export function categoryTotals(subscriptions: Subscription[]) {
  return subscriptions.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + parseSubscriptionCost(item.cost);
    return acc;
  }, {});
}

export function upcomingRenewals(subscriptions: Subscription[], windowDays: number) {
  return subscriptions
    .map((item) => ({ item, days: daysUntil(item.renewal) }))
    .filter((entry): entry is { item: Subscription; days: number } => entry.days !== null && entry.days >= 0 && entry.days <= windowDays)
    .sort((a, b) => a.days - b.days);
}

export function expiredSubscriptions(subscriptions: Subscription[]) {
  return subscriptions
    .map((item) => ({ item, days: daysUntil(item.renewal) }))
    .filter((entry): entry is { item: Subscription; days: number } => entry.days !== null && entry.days < 0)
    .sort((a, b) => a.days - b.days);
}

export function highestCostSubscriptions(subscriptions: Subscription[], count = 3) {
  return [...subscriptions]
    .sort((a, b) => parseSubscriptionCost(b.cost) - parseSubscriptionCost(a.cost))
    .slice(0, count);
}
