"use client";

import { useEffect, useState } from "react";
import { defaultSettings, loadSettings, saveSettings } from "./settings-store";
import type { AppSettings } from "./settings-store";

const currencies = ["Rs.", "$", "EUR", "GBP", "INR"];
const cycles = ["Monthly", "Yearly", "Quarterly", "One-time"];

export default function SettingsPanel() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettings(loadSettings()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function update<K extends keyof AppSettings>(key: K, value: AppSettings[K]) {
    setSaved(false);
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function submit() {
    saveSettings(settings);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
        <h2 className="text-xl font-bold text-white">Preferences</h2>
        <div className="mt-6 grid gap-5">
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[#cdd8d0]">Currency</span>
            <select value={settings.currency} onChange={(event) => update("currency", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]">
              {currencies.map((currency) => <option key={currency}>{currency}</option>)}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[#cdd8d0]">Renewal reminder window</span>
            <input type="number" min="1" max="90" value={settings.reminderDays} onChange={(event) => update("reminderDays", Number(event.target.value) || 1)} className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-[#78ffd6]" />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[#cdd8d0]">Default billing cycle</span>
            <select value={settings.defaultCycle} onChange={(event) => update("defaultCycle", event.target.value)} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]">
              {cycles.map((cycle) => <option key={cycle}>{cycle}</option>)}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[#cdd8d0]">Theme</span>
            <select value={settings.theme} onChange={(event) => update("theme", event.target.value as AppSettings["theme"])} className="rounded-lg border border-white/10 bg-[#07100f] px-4 py-3 text-white outline-none focus:border-[#78ffd6]">
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>

          <label className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#07100f] px-4 py-3">
            <span>
              <span className="block text-sm font-semibold text-white">AI recommendations</span>
              <span className="mt-1 block text-xs text-[#cdd8d0]">Show savings and overlap suggestions from subscription data.</span>
            </span>
            <input type="checkbox" checked={settings.aiRecommendations} onChange={(event) => update("aiRecommendations", event.target.checked)} className="h-5 w-5 accent-[#08765b]" />
          </label>
        </div>

        <button onClick={submit} className="mt-6 rounded-full bg-[#78ffd6] px-5 py-3 text-sm font-bold text-[#07100f] shadow-[0_18px_48px_rgba(37,208,162,0.24)]">
          Save Settings
        </button>
        {saved && <p className="mt-3 text-sm font-semibold text-[#78ffd6]">Settings saved.</p>}
      </div>

      <div className="rounded-lg border border-white/10 bg-[#091310]/80 p-6">
        <h2 className="text-xl font-bold text-white">What This Controls</h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-[#cdd8d0]">
          <p>Currency is applied when new subscriptions are added without a currency prefix.</p>
          <p>Reminder window controls which renewals appear as upcoming on the dashboard.</p>
          <p>Default billing cycle is preselected on the Add Subscription form.</p>
          <p>Theme preference updates the whole app immediately and persists across pages.</p>
        </div>
      </div>
    </div>
  );
}
