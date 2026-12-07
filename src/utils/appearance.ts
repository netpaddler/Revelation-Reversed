import { Appearance } from "react-native";

import { readAppearance, writeAppearance } from "@/utils/appearance-store";

export type AppearancePreference = "system" | "light" | "dark";

export const appearanceOptions: { value: AppearancePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function isPreference(value: string | null): value is AppearancePreference {
  return value === "system" || value === "light" || value === "dark";
}

export function getAppearance(): AppearancePreference {
  const saved = readAppearance();
  return isPreference(saved) ? saved : "system";
}

function apply(pref: AppearancePreference): void {
  // The web build has no setColorScheme. There the browser setting decides,
  // until the Mac version adds its own override.
  if (typeof Appearance.setColorScheme !== "function") return;
  // "auto" removes any override and follows the phone setting again.
  Appearance.setColorScheme(pref === "system" ? "auto" : pref);
}

export function setAppearance(pref: AppearancePreference): void {
  writeAppearance(pref);
  apply(pref);
}

// Call once at startup, before the first screen renders.
export function loadAppearance(): void {
  apply(getAppearance());
}
