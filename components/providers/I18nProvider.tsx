'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { defaultLocale, dictionary, type Locale, type TranslationKey } from '@/lib/i18n/dictionary';

const STORAGE_KEY = 'pakuantara-language';

interface I18nContextValue {
  locale: Locale;
  t: (key: TranslationKey) => string;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function isSupportedLocale(value: string | null): value is Locale {
  return value === 'id' || value === 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  // Restore the persisted preference after mount (matches the original
  // page's behavior of defaulting to "id" for the very first paint and
  // only reading localStorage once the script executes). localStorage is
  // unavailable during SSR, so this one-time hydration read must happen in
  // an effect; the resulting single extra render is the accepted,
  // well-known trade-off for this pattern.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isSupportedLocale(saved)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client hydration read, see comment above
        setLocaleState(saved);
      }
    } catch {
      // localStorage may be unavailable (privacy mode, disabled storage) -
      // fall back silently to the default locale, same as the source page.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore write failures (e.g. storage disabled/full).
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'id' : 'en');
  }, [locale, setLocale]);

  const t = useCallback(
    (key: TranslationKey): string => {
      const table = dictionary[locale];
      if (table && key in table) return table[key];
      const fallback = dictionary[defaultLocale];
      if (fallback && key in fallback) return fallback[key];
      if (process.env.NODE_ENV !== 'production') {
        console.warn('[i18n] missing translation for key:', key);
      }
      return `[missing:${key}]`;
    },
    [locale],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale, t, setLocale, toggleLocale }),
    [locale, t, setLocale, toggleLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an <I18nProvider>');
  }
  return ctx;
}
