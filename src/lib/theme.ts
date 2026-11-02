import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
const KEY = "theme";
const listeners = new Set<() => void>();

/** The attribute on <html> is the single source of truth (set before first paint by `themeInitScript`). */
export const getTheme = (): Theme =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function setTheme(next: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-fade"); // lets colours cross-fade for a moment instead of snapping
  root.dataset.theme = next;
  try { localStorage.setItem(KEY, next); } catch { /* private mode: the choice just won't persist */ }
  listeners.forEach((l) => l());
  window.setTimeout(() => root.classList.remove("theme-fade"), 700);
}

export const subscribeTheme = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
export const useTheme = (): Theme => useSyncExternalStore(subscribeTheme, getTheme, () => "dark");
