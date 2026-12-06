'use client';

import { type ComponentPropsWithoutRef } from 'react';
import { useLanguage } from './LanguageProvider';
import { generalHindi } from '@/lib/language/general';
import { isHindiGeneralPath } from '@/lib/language/regions';
import { translateHindi } from '@/lib/language/navigation';

/** Only completed general pages opt in; field values and component state stay unchanged. */
export function useGeneralLanguage() {
  const context = useLanguage();
  const language = isHindiGeneralPath(context.path) ? context.language : 'en';
  const t = (source: string, values?: Record<string, string | number>) => {
    let text = language === 'hi' ? generalHindi[source] ?? translateHindi(source) : source;
    if (values) for (const [key, value] of Object.entries(values)) text = text.replaceAll(`{${key}}`, String(value));
    return text;
  };
  return { language, t };
}
export function GeneralText({ source }: { source: string }) {
  const { t } = useGeneralLanguage();
  return <>{t(source)}</>;
}
export function GeneralArticle(props: ComponentPropsWithoutRef<'article'>) {
  const { language } = useGeneralLanguage();
  return <article {...props} lang={language} />;
}
export function GeneralNav(props: ComponentPropsWithoutRef<'nav'>) {
  const { t } = useGeneralLanguage();
  return <nav {...props} aria-label={props['aria-label'] ? t(props['aria-label']) : undefined} />;
}
