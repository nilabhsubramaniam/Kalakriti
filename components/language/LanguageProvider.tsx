'use client';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { translateHindi } from '@/lib/language/navigation';
import { isHindiRegionPath } from '@/lib/language/regions';

type Language = 'en' | 'hi';
const LanguageContext = createContext<{ language: Language; selectLanguage: (language: Language) => void }>({ language: 'en', selectLanguage: () => {} });
const preferenceKey = 'kalakriti-home-language-v1';

/** Only interface state changes; URLs, theme slots and page identity remain untouched. */
export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    try { if (localStorage.getItem(preferenceKey) === 'hi') setLanguage('hi'); } catch { /* Storage is optional. */ }
  }, []);
  const selectLanguage = useCallback((next: Language) => {
    setLanguage(next);
    try { localStorage.setItem(preferenceKey, next); } catch { /* The current session still works. */ }
  }, []);
  return <LanguageContext.Provider value={{ language, selectLanguage }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const value = useContext(LanguageContext);
  const path = usePathname();
  return { ...value, path, locale: value.language, t: (source: string, values?: Record<string, string | number>) => {
    let text = value.language === 'hi' ? translateHindi(source) : source;
    if (values) for (const [key, replacement] of Object.entries(values)) text = text.replaceAll(`{${key}}`, String(replacement));
    return text;
  } };
}

/** Detail controls use published regional scope; published shopping pages are included, and the picker also covers Explore and account pages. */
export function useRegionalLanguage(includePagePicker = false) {
  const context = useLanguage();
  const enabled = isHindiRegionPath(context.path) || context.path === '/crafts' || context.path === '/cart' || (includePagePicker && (context.path === '/explore' || context.path === '/login' || context.path === '/signup'));
  return { ...context, enabled, t: (source: string, values?: Record<string, string | number>) => {
    if (enabled) return context.t(source, values);
    let text = source;
    if (values) for (const [key, value] of Object.entries(values)) text = text.replaceAll(`{${key}}`, String(value));
    return text;
  } };
}
