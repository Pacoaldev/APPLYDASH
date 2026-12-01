"use client";

import { createContext, useContext, useSyncExternalStore, useState, useCallback } from "react";
import { translations, type Locale } from "@/lib/i18n/translations";

const STORAGE_KEY = "applydash-locale";

type Messages = (typeof translations)[Locale];

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
  mounted: boolean;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

// localStorage is an external store, so it is read through useSyncExternalStore
// instead of being mirrored into state from an effect.
const localeListeners = new Set<() => void>();
const subscribeLocaleStore = (listener: () => void) => {
  localeListeners.add(listener);
  return () => {
    localeListeners.delete(listener);
  };
};
const notifyLocaleStore = () => localeListeners.forEach((listener) => listener());

function getStoredLocale(): Locale | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "es" ? stored : null;
  } catch {
    // ponytail: ignore blocked storage
    return null;
  }
}

const getServerLocale = () => null;

// Mount guard: false while server rendering and during hydration, true afterwards.
const noopSubscribe = () => () => {};
const getMounted = () => true;
const getServerMounted = () => false;

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const storedLocale = useSyncExternalStore(subscribeLocaleStore, getStoredLocale, getServerLocale);
  const [localeOverride, setLocaleOverride] = useState<Locale | null>(null);
  const mounted = useSyncExternalStore(noopSubscribe, getMounted, getServerMounted);
  const locale = localeOverride ?? storedLocale ?? "en";

  const setLocale = useCallback((next: Locale) => {
    setLocaleOverride(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ponytail: ignore
    }
    notifyLocaleStore();
  }, []);

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, t: translations[locale], mounted }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
