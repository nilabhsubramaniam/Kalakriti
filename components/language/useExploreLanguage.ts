'use client';

import { useLanguage } from '@/components/language/LanguageProvider';
import { exploreHindi } from '@/lib/language/explore';
import { translateHindi } from '@/lib/language/navigation';

/** Map identifiers stay English; only displayed copy follows the chosen language. */
export function useExploreLanguage() {
  const context = useLanguage();
  const language = context.path === '/explore' ? context.language : 'en';
  const t = (source: string, values?: Record<string, string | number>) => {
    let result = language === 'hi' ? exploreHindi[source] ?? translateHindi(source) : source;
    if (values) for (const [key, value] of Object.entries(values)) result = result.replaceAll(`{${key}}`, String(value));
    return result;
  };
  return { language, t };
}
