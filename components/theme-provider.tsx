"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, useState } from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "applydash-theme";

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  cycleTheme: () => void;
  mounted: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(resolved: ResolvedTheme) {
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

function getStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "dark" || stored === "light" || stored === "system" ? stored : null;
  } catch {
    return null;
  }
}

// localStorage and prefers-color-scheme are external stores: read them during
// render through useSyncExternalStore instead of mirroring them into state.
const themeListeners = new Set<() => void>();
const subscribeThemeStore = (listener: () => void) => {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
};
const notifyThemeStore = () => themeListeners.forEach((listener) => listener());

function subscribeSystemTheme(listener: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", listener);
  return () => mq.removeEventListener("change", listener);
}

const getServerTheme = () => null;
const getServerSystemTheme = (): ResolvedTheme => "light";

// Mount guard: false while server rendering and during hydration, true afterwards.
const noopSubscribe = () => () => {};
const getMounted = () => true;
const getServerMounted = () => false;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const storedTheme = useSyncExternalStore(subscribeThemeStore, getStoredTheme, getServerTheme);
  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemTheme,
    getServerSystemTheme,
  );
  const [themeOverride, setThemeOverride] = useState<Theme | null>(null);
  const mounted = useSyncExternalStore(noopSubscribe, getMounted, getServerMounted);
  const theme = themeOverride ?? storedTheme ?? "system";
  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    // Only touch the DOM once the browser-only snapshots are in use (the inline
    // layout script already picked the right class for the first paint).
    if (!mounted) return;
    applyTheme(resolvedTheme);
  }, [mounted, resolvedTheme]);

  const setTheme = (next: Theme) => {
    setThemeOverride(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ponytail: localStorage may be blocked
    }
    notifyThemeStore();
  };

  const cycleTheme = () => {
    const order: Theme[] = ["light", "dark", "system"];
    const idx = order.indexOf(theme);
    setTheme(order[(idx + 1) % order.length]);
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, cycleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
