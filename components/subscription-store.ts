export type Subscription = {
  id: string;
  software: string;
  category: string;
  cost: string;
  cycle: string;
  renewal: string;
  description?: string;
  users: number;
  status: string;
  source?: "user";
};

export function loadStoredSubscriptions() {
  try {
    const raw = window.localStorage.getItem("saasense-subs");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? normalizeSubscriptions(parsed) : [];
  } catch {
    return [];
  }
}

export function saveStoredSubscriptions(subscriptions: Subscription[]) {
  window.localStorage.setItem("saasense-subs", JSON.stringify(subscriptions));
  window.dispatchEvent(new Event("saasense-subs-updated"));
}

export function parseSubscriptionCost(cost: string) {
  const amount = Number(String(cost).replace(/[^0-9.]/g, "")) || 0;
  return amount;
}

export function detectStatus(renewal: string) {
  const renewalTime = Date.parse(renewal);
  if (Number.isNaN(renewalTime)) return "Active";

  const days = Math.ceil((renewalTime - Date.now()) / (1000 * 60 * 60 * 24));
  if (days < 0) return "Expired";
  if (days <= 7) return "Review";
  return "Active";
}

export function normalizeSubscriptions(items: Array<Partial<Subscription> & { price?: string }>) {
  return items.map((item, index) => {
    const renewal = item.renewal || "";
    return {
      id: item.id || `sub-${Date.now()}-${index}`,
      software: item.software || "Untitled service",
      category: item.category || "General",
      cost: item.cost || item.price || "Rs. 0",
      cycle: item.cycle || "Monthly",
      renewal,
      description: item.description || "",
      users: Number(item.users) || 1,
      status: item.status || detectStatus(renewal),
      source: item.source || "user",
    };
  });
}
