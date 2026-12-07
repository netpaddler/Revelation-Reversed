// Web build: keep the preference in localStorage instead of SQLite.
const KEY = "appearance";

export function readAppearance(): string | null {
  try {
    return globalThis.localStorage?.getItem(KEY) ?? null;
  } catch {
    return null;
  }
}

export function writeAppearance(value: string): void {
  try {
    globalThis.localStorage?.setItem(KEY, value);
  } catch {
    // Losing the preference is harmless: the app falls back to the browser setting.
  }
}
