'use client';
import Image from 'next/image';
import { type ComponentProps, type ReactNode } from 'react';
import { useLanguage } from './LanguageProvider';

export function HomeText({ english, hindi, tagged = false }: { english: string; hindi: string; tagged?: boolean }) {
  const { language } = useLanguage();
  const text = language === 'hi' ? hindi : english;
  return tagged ? <span lang={language}>{text}</span> : <>{text}</>;
}
/** Same root element and classes as the original homepage, with a local language tag. */
export function HomeSurface({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  return <div className="kk-home kk-home-editorial kk-home-journal" lang={language}>{children}</div>;
}
export function HomeImage({ hindiAlt, ...props }: ComponentProps<typeof Image> & { hindiAlt?: string }) {
  const { language } = useLanguage();
  return <Image {...props} alt={language === 'hi' ? hindiAlt ?? props.alt : props.alt} />;
}
