'use client';

import { useLanguage } from '@/components/language/LanguageProvider';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';

/** Server-rendered stories remain available through native scrolling. */
export default function RegionalStoryRail({ children, count }: { children: ReactNode; count: number }) {
  const { t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const id = useId();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = track.current;
    const wrapper = container.current;
    if (!element || !wrapper) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let interactingUntil = 0;
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false;
    }, { threshold: 0.25 });
    observer.observe(element);
    const defer = () => { interactingUntil = Date.now() + 8000; };
    element.addEventListener('pointerdown', defer, { passive: true });
    element.addEventListener('wheel', defer, { passive: true });
    element.addEventListener('keydown', defer);
    const timer = window.setInterval(() => {
      if (paused || preference.matches || !visible || document.hidden || element.contains(document.activeElement) || Date.now() < interactingUntil) return;
      const maximum = element.scrollWidth - element.clientWidth;
      if (maximum <= 1) return;
      const origin = element.getBoundingClientRect().left + element.clientLeft;
      const destinations = Array.from(element.children).map(child => Math.max(0, Math.min(maximum,
        child.getBoundingClientRect().left - origin + element.scrollLeft,
      )));
      const next = destinations.find(left => left > element.scrollLeft + 4);
      element.scrollTo({ left: next ?? 0, behavior: next === undefined ? 'instant' : 'smooth' });
    }, 6000);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      element.removeEventListener('pointerdown', defer);
      element.removeEventListener('wheel', defer);
      element.removeEventListener('keydown', defer);
    };
  }, [paused]);

  return <div className="kk-regional-stories" ref={container}>
    <div className="kk-story-rail-controls"><p>{t('{count} regional stories', { count })} <span>{t('· Swipe or scroll to explore')}</span></p></div>
    <p id={`${id}-help`} className="kk-sr-only">{t(paused ? 'Automatic movement is paused. Press Space to resume.' : 'Focus pauses movement while reading. Press Space to keep movement paused.')}</p>
    <div className="kk-journal-story-grid kk-story-rail" ref={track} id={id} tabIndex={0} role="region" aria-label={t('Regional craft stories')} aria-keyshortcuts="Space" aria-describedby={`${id}-help`} onKeyDown={event => {
      if (event.target === event.currentTarget && event.key === ' ') { event.preventDefault(); setPaused(value => !value); }
    }}>{children}</div>
  </div>;
}
