"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { applyCurrency, defaultSettings, loadSettings } from "./settings-store";
import { detectStatus, loadStoredSubscriptions, saveStoredSubscriptions } from "./subscription-store";
import type { Subscription } from "./subscription-store";

const categories = ["AI Tool", "Design", "Entertainment", "Productivity", "Cloud", "Finance", "Education", "General"];
const cycles = ["Monthly", "Yearly", "Quarterly", "One-time"];

export default function AddSubscriptionForm() {
  const router = useRouter();
  const [settings, setSettings] = useState(defaultSettings);
  const [form, setForm] = useState({
    software: "",
    category: "AI Tool",
    cost: "",
    cycle: defaultSettings.defaultCycle,
    renewal: "",
    description: "",
    users: "1",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    function syncSettings() {
      const next = loadSettings();
      setSettings(next);
      setForm((current) => ({
        ...current,
        cycle: current.cycle === defaultSettings.defaultCycle ? next.defaultCycle : current.cycle,
      }));
    }

    const timer = window.setTimeout(syncSettings, 0);
    window.addEventListener("saasense-settings-updated", syncSettings);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("saasense-settings-updated", syncSettings);
    };
  }, []);

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.software.trim() || !form.cost.trim() || !form.renewal.trim()) {
      setError("Service name, price, and renewal date are required.");
      return;
    }

    const subscription: Subscription = {
      id: `sub-${crypto.randomUUID()}`,
      software: form.software.trim(),
      category: form.category,
      cost: applyCurrency(form.cost, settings.currency),
      cycle: form.cycle,
      renewal: form.renewal,
      description: form.description.trim(),
      users: Number(form.users) || 1,
      status: detectStatus(form.renewal),
      source: "user",
    };

    saveStoredSubscriptions([subscription, ...loadStoredSubscriptions()]);
    router.push("/subscriptions");
  }

  return (
    <div className="mx-auto max-w-3xl rounded-lg border border-white/10 bg-[#091310]/80 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
      <form className="grid gap-4" onSubmit={submit}>
        {error && <p className="rounded-lg border border-rose-300/20 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-200">{error}</p>}

        <div>
          <label className="mb-2 block text-sm text-[#cdd8d0]">Service Name</label>
          <input value={form.software} onChange={(event) => update("software", event.target.value)} placeholder="ChatGPT, Netflix, Canva" className="w-full rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-[#cdd8d0]">Category</label>
            <select value={form.category} onChange={(event) => update("category", event.target.value)} className="w-full rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]">
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm text-[#cdd8d0]">Billing Cycle</label>
            <select value={form.cycle} onChange={(event) => update("cycle", event.target.value)} className="w-full rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]">
              {cycles.map((cycle) => <option key={cycle}>{cycle}</option>)}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm text-[#cdd8d0]">Price</label>
            <input value={form.cost} onChange={(event) => update("cost", event.target.value)} placeholder={`${settings.currency} 1,999`} className="w-full rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-[#cdd8d0]">Renewal Date</label>
            <input type="date" value={form.renewal} onChange={(event) => update("renewal", event.target.value)} className="w-full rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-[#cdd8d0]">Users</label>
            <input type="number" min="1" value={form.users} onChange={(event) => update("users", event.target.value)} className="w-full rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm text-[#cdd8d0]">Description</label>
          <textarea value={form.description} onChange={(event) => update("description", event.target.value)} rows={4} placeholder="What is this subscription used for?" className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
        </div>

        <button type="submit" className="rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f] shadow-[0_18px_48px_rgba(37,208,162,0.24)]">
          Add Subscription
        </button>
      </form>
    </div>
  );
}
