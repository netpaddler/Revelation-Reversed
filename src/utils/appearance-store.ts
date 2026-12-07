import Storage from "expo-sqlite/kv-store";

const KEY = "appearance";

export function readAppearance(): string | null {
  try {
    return Storage.getItemSync(KEY);
  } catch {
    return null;
  }
}

export function writeAppearance(value: string): void {
  try {
    Storage.setItemSync(KEY, value);
  } catch {
    // Losing the preference is harmless: the app falls back to the phone setting.
  }
}
