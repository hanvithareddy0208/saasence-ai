export type AppSettings = {
  currency: string;
  reminderDays: number;
  defaultCycle: string;
  aiRecommendations: boolean;
  theme: "dark" | "light";
};

export const defaultSettings: AppSettings = {
  currency: "Rs.",
  reminderDays: 30,
  defaultCycle: "Monthly",
  aiRecommendations: true,
  theme: "dark",
};

export function loadSettings() {
  try {
    const raw = window.localStorage.getItem("saasense-settings");
    const parsed = raw ? JSON.parse(raw) : {};
    return { ...defaultSettings, ...parsed } as AppSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: AppSettings) {
  window.localStorage.setItem("saasense-settings", JSON.stringify(settings));
  window.localStorage.setItem("saasense-theme", settings.theme);
  window.dispatchEvent(new Event("saasense-settings-updated"));
  window.dispatchEvent(new Event("saasense-theme-updated"));
}

export function applyCurrency(value: string, currency: string) {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  if (/^[a-zA-Z₹$€£]/.test(trimmed)) return trimmed;
  return `${currency} ${trimmed}`;
}
