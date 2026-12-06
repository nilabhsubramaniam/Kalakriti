'use client';

import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { displayName, REGIONS, STATE_THEMES, TOUR_ORDER, themeFor } from '@/lib/stateThemes';
import { slugForState } from '@/lib/states/slugs';
import { stateThemeVars } from '@/lib/states/theme';
import { useRegionStore } from '@/lib/store/useRegionStore';
import { useCulturalShowcase } from '@/lib/store/useCulturalShowcase';
import { type IndiaScene } from '@/lib/three/types';
import { useExploreLanguage } from '@/components/language/useExploreLanguage';
import { Motif } from '@/components/ornament/Motifs';
import SelectField from '@/components/shared/SelectField';
import RegionPreview from '@/components/landing/RegionPreview';

const MapThreeView = dynamic(() => import('@/components/landing/MapThreeView'), { ssr: false });
const IndiaMap = dynamic(() => import('@/components/landing/IndiaMap'), {
  ssr: false,
  loading: CulturalMapLoading,
});
function CulturalMapLoading() {
  const { t } = useExploreLanguage();
  return <p className="kk-relief-loading" role="status">{t('Opening the cultural map…')}</p>;
}
const quickStates = ['Bihar', 'Rajasthan', 'West Bengal', 'Kerala'];

/** Both renderers share one selection, one theme preview and one tour clock. */
export default function RegionalDiscovery() {
  const { language, t } = useExploreLanguage();
  const selected = useRegionStore(s => s.selected);
  const select = useRegionStore(s => s.select);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mode, setMode] = useState<'3d' | '2d'>('3d');
  const [ready, setReady] = useState(false);
  const [failure, setFailure] = useState(false);
  const [visible, setVisible] = useState(false);
  const [activated, setActivated] = useState(false);
  const section = useRef<HTMLElement>(null);
  const scene = useRef<IndiaScene | null>(null);
  const previewCard = useRef<HTMLDivElement>(null);
  const hoverClear = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showcase = useCulturalShowcase(visible && (mode === '2d' || ready));
  const region = (showcase.running ? selected : hovered ?? selected) ?? 'Bihar';
  const theme = themeFor(region);
  const keepPreview = useCallback(() => {
    if (hoverClear.current) clearTimeout(hoverClear.current);
    hoverClear.current = null;
  }, []);
  const choose = useCallback((name: string) => { keepPreview(); setHovered(null); select(name); }, [keepPreview, select]);
  const preview = useCallback((name: string | null) => {
    keepPreview();
    if (name) { setHovered(name); useRegionStore.getState().stopTour(); }
    else hoverClear.current = setTimeout(() => {
      hoverClear.current = null;
      // Native canvas leave can arrive after React's card-enter event.
      const card = previewCard.current;
      if (!card?.matches(':hover') && !card?.contains(document.activeElement)) setHovered(null);
    }, 300);
  }, [keepPreview]);

  useEffect(() => () => keepPreview(), [keepPreview]);
  const controller = useCallback((value: IndiaScene | null) => { scene.current = value; }, []);
  const onReady = useCallback(() => setReady(true), []);
  const fallback = useCallback(() => { setMode('2d'); setReady(false); setFailure(true); setHovered(null); }, []);
  const motif = useCallback(() => previewCard.current?.querySelector<SVGSVGElement>('[data-region-motif] svg') ?? null, []);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      const isVisible = entries.some(entry => entry.isIntersecting);
      setVisible(isVisible);
      if (isVisible) setActivated(true);
    }, { rootMargin: '100px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fromHash = () => {
      let name: string;
      try { name = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      if (STATE_THEMES[name]) {
        choose(name);
        section.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
      else if (!name || name === 'heritage') select(null);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [choose, select]);

  useEffect(() => {
    // Leave normal section anchors intact when no state has been selected.
    if (selected) window.history.replaceState(null, '', `#${encodeURIComponent(selected)}`);
  }, [selected]);

  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.target instanceof Element && event.target.closest('.nav')) return;
      if (event.key === 'Escape') { select(null); setHovered(null); scene.current?.reset(); }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [select]);

  const reset = () => {
    keepPreview(); select(null); setHovered(null); scene.current?.reset();
    history.replaceState(null, '', location.pathname + location.search + '#heritage');
  };
  const changeMode = (next: '3d' | '2d') => {
    showcase.stop(); setHovered(null); setReady(false); setFailure(false); setMode(next);
  };

  return <section ref={section} className="kk-discovery-hero kk-explore-page" lang={language} id="heritage" aria-labelledby="heritage-title" style={stateThemeVars(region)} data-map-mode={mode}>
    <header className="kk-discovery-intro">
      <div><Link className="kk-explore-back" href="/"><ArrowLeft className="kk-ui-icon" size={16} aria-hidden="true" />{t("Back to Kalakriti")}</Link><p className="kk-home-eyebrow">{t("Explore India · One region at a time")}</p><h1 id="heritage-title">{t("An atlas of")}{' '}<em>{t("living traditions.")}</em></h1></div>
      <p>{t("Follow the map to the people,")}<br />{t("materials and traditions behind the craft.")}</p>
    </header>
    <div className="kk-discovery-workspace">
      <div className="kk-discovery-controls">
        <div className="kk-region-picker"><label htmlFor="map-region">{t("Choose a state")}</label><SelectField aria-label={t("Choose a state")} id="map-region" value={selected ?? ''} onChange={e => e.target.value ? choose(e.target.value) : reset()}><option value="">{t("All of India")}</option>{REGIONS.map(group => <optgroup key={group.label} label={t(group.label)}>{group.states.map(state => <option key={state} value={state}>{t(displayName(state))}</option>)}</optgroup>)}</SelectField></div>
        <div className="kk-showcase" data-showcase-control>
          <button type="button" className="kk-showcase-step" aria-label={t("Previous showcase state")} onClick={() => showcase.step(-1)}><ChevronLeft className="kk-ui-icon" size={16} aria-hidden="true" /></button>
          <button type="button" className="kk-showcase-play" onClick={showcase.toggle} aria-pressed={showcase.running}>{showcase.running ? <Pause className="kk-ui-icon" size={16} aria-hidden="true" /> : <Play className="kk-ui-icon" size={16} aria-hidden="true" />}{showcase.running ? t('Pause showcase') : t('Cultural showcase')}</button>
          <button type="button" className="kk-showcase-step" aria-label={t("Next showcase state")} onClick={() => showcase.step(1)}><ChevronRight className="kk-ui-icon" size={16} aria-hidden="true" /></button>
          <span className="kk-showcase-progress" aria-label={t("Showcase progress")}>{Math.max(showcase.index + 1, 1)} / {TOUR_ORDER.length}</span>
        </div>
      </div>
      <div className="kk-discovery-body">
        <div className="kk-discovery-map" aria-label={t("Interactive regional discovery")}>
          <div className="kk-map-topline"><span><span className="kk-map-live-dot" />{hovered ? t('Previewing') : selected ? t('Exploring') : t('Our first chapter')} <strong>{t(displayName(region))}</strong></span><button type="button" onClick={reset} aria-label={t("Reset to all of India")}><RotateCcw className="kk-ui-icon" size={16} aria-hidden="true" /> <span>{t("All India")}</span></button></div>
          <div className="kk-relief-stage">
            {mode === '3d' && <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {!ready && <img className="kk-relief-poster" src="/maps/india-poster.svg" width="720" height="740" alt="" aria-hidden="true" />}
              {activated && <MapThreeView preview={region} selected={selected} touring={showcase.running} onHover={preview} onSelect={choose} onFailure={fallback} onController={controller} onReady={onReady} motif={motif} />}
              {!ready && <p className="kk-relief-loading" role="status">{t("Preparing your journey…")}</p>}
              <div className="kk-relief-zoom" aria-label={t("3D map zoom")}><button type="button" onClick={() => scene.current?.zoom(1)} disabled={!ready} aria-label={t("Zoom in")}><Plus className="kk-ui-icon" size={16} aria-hidden="true" /></button><button type="button" onClick={() => scene.current?.zoom(-1)} disabled={!ready} aria-label={t("Zoom out")}><Minus className="kk-ui-icon" size={16} aria-hidden="true" /></button></div>
              <span className="kk-relief-hint">{t("Hover to discover · Tap or click to select")}<br /><small>{t("Drag gently to change your view")}</small></span>
            </>}
            {mode === '2d' && <IndiaMap embedded managed onPreview={preview} />}
          </div>
          <div className="kk-map-bottomline"><p><span />{t("State colours follow their regional craft palettes")}</p><div className="kk-map-modes" aria-label={t("Map display")}><button type="button" aria-pressed={mode === '3d'} onClick={() => changeMode('3d')}>{t("3D map")}</button><button type="button" aria-pressed={mode === '2d'} onClick={() => changeMode('2d')}>{t("2D map")}</button></div></div>
          <div className="kk-quick-regions" aria-label={t("Featured regions")}>{quickStates.map(state => <button key={state} type="button" onClick={() => choose(state)} aria-pressed={selected === state}>{t(displayName(state))}</button>)}</div>
          {failure && <p className="kk-map-fallback" role="status">{t("The 3D view isn’t available right now. The interactive 2D map and region selector remain available.")}</p>}
        </div>
        <div ref={previewCard} className="kk-discovery-preview" onPointerEnter={keepPreview} onPointerLeave={() => preview(null)} onFocusCapture={keepPreview} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) preview(null); }}><RegionPreview region={region} previewing={Boolean(hovered && hovered !== selected)} touring={showcase.running} onSelect={() => choose(region)} /></div>
      </div>
      <p className="kk-sr-only" role="status" aria-live="polite">{selected ? t('{region} selected. Explore its traditions in the state preview.', { region: t(displayName(selected)) }) : t('All of India. Bihar is our featured first chapter.')}</p>
      <div className="kk-discovery-caption"><span><Motif name={theme.motif} size={19} />{t(theme.script.roman)} <span aria-hidden="true">·</span> {t(theme.script.meaning)}</span><Link href={`/state/${slugForState(region)}`}>{t('The stories of {region}', { region: t(displayName(region)) })} <BookOpen className="kk-ui-icon" size={16} aria-hidden="true" /></Link></div>
    </div>
  </section>;
}
