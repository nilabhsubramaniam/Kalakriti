'use client';
import Link from 'next/link';
import { type ComponentProps } from 'react';
import { useLanguage } from './LanguageProvider';

/** Preserve each state article's element, theme slots and classes while tagging its copy. */
export function TranslatedArticle(props: ComponentProps<'article'>) {
  const { language } = useLanguage();
  return <article {...props} lang={language} />;
}
export function LanguageNav({ hindiLabel, enabled = true, ...props }: ComponentProps<'nav'> & { hindiLabel: string; enabled?: boolean }) {
  const { language } = useLanguage();
  return <nav {...props} aria-label={enabled && language === 'hi' ? hindiLabel : props['aria-label']} />;
}
export function LanguageAnchor({ hindiLabel, ...props }: ComponentProps<'a'> & { hindiLabel: string }) {
  const { language } = useLanguage();
  return <a {...props} aria-label={language === 'hi' ? hindiLabel : props['aria-label']} />;
}

export function LanguageLinkLabel({ english, hindi, children, ...props }: ComponentProps<typeof Link> & { english: string; hindi: string }) {
  const { language } = useLanguage();
  return <Link {...props} aria-label={language === 'hi' ? hindi : english}>{children}</Link>;
}
