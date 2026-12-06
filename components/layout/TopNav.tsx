'use client';

import { useLanguage } from '@/components/language/LanguageProvider';

import { ArrowLeft, ArrowRight, ChevronDown, Menu, X, Map, UserRound } from 'lucide-react';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CartLink } from '@/components/commerce/ShopControls';
import CraftSearch from '@/components/layout/CraftSearch';
import LanguageDropdown from '@/components/language/LanguageDropdown';
import { isHindiRegionPath, isHindiGeneralPath } from '@/lib/language/regions';
import HindiBrand from '@/components/language/HindiBrand';
import { regionalJournals } from '@/lib/states/journalTheme';
import { SLUG_TO_STATE } from '@/lib/states/slugs';
import { stateThemeVars } from '@/lib/states/theme';
import { REGIONS, STATE_THEMES, displayName, themeFor } from '@/lib/stateThemes';
/* The slug map only — importing the registry would pull every state's
   catalogue into the bundle for a nav that renders on every page. */
import { slugForState } from '@/lib/states/slugs';
import { useRegionStore } from '@/lib/store/useRegionStore';
import { Motif } from '@/components/ornament/Motifs';

const pageLinks = [
  { href: '/', label: 'Home' },
  { href: '/#collections', label: 'Traditions' },
  { href: '/#community', label: 'Craft stories' },
  { href: '/#about', label: 'Our idea' },
];

function focusFirstMenuControl(panel: HTMLDivElement | null) {
  const first = Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button') ?? []).find(item => item.getClientRects().length > 0);
  first?.focus();
}

export default function TopNav() {
  const { path: pathname, language, t } = useLanguage();
  const routeState = pathname.startsWith('/state/') ? SLUG_TO_STATE[pathname.split('/')[2]] : null;
  const regionalSlug = pathname.startsWith('/state/') ? pathname.split('/')[2] : '';
  const regional = Boolean(regionalJournals[regionalSlug]);
  const regionalRoot = `/state/${regionalSlug}`;
  const accountPage = pathname === '/login' || pathname === '/signup';
  const links = regional ? [{ href: regionalRoot, label: 'Overview' }, { href: `${regionalRoot}#crafts`, label: 'Crafts' }, { href: `${regionalRoot}#culture`, label: 'The journal' }, { href: `${regionalRoot}#visit`, label: 'Discover' }] : pageLinks;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [compactMenu, setCompactMenu] = useState(false);
  const [expandedRegion, setExpandedRegion] = useState<string | null>(REGIONS[0].label);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef(false);
  const [hash, setHash] = useState('');
  const selected = useRegionStore(s => s.selected);
  const select   = useRegionStore(s => s.select);
  const menuRef  = useRef<HTMLDivElement>(null);

  const visibleRegion = routeState ?? selected;
  const current = visibleRegion ? themeFor(visibleRegion) : null;

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    setOpen(false);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 640px)');
    const update = () => setCompactMenu(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const showMenu = () => {
    const activeGroup = REGIONS.find(region => region.states.includes(routeState ?? selected ?? ''));
    setExpandedRegion(activeGroup?.label ?? REGIONS[0].label);
    setOpen(true);
  };

  const currentPage = (href: string): 'page' | 'location' | undefined => {
    if (regional) return pathname === regionalRoot && href === `${regionalRoot}${hash}` ? (hash ? 'location' : 'page') : undefined;
    if (href === '/crafts') return pathname === '/crafts' ? 'page' : undefined;
    if (pathname !== '/') return undefined;
    if (href === '/') return hash ? undefined : 'page';
    return href === `/${hash}` || (href === '/#collections' && hash === '#categories') ? 'location' : undefined;
  };
  const followPage = (href: string) => { setOpen(false); setHash(href.includes('#') ? href.slice(href.indexOf('#')) : ''); };

  /* Keep interior clicks stable; dismiss when focus or a pointer leaves the disclosure. */
  useEffect(() => {
    if (!open) return;
    if (focusOnOpen.current) { focusOnOpen.current = false; focusFirstMenuControl(panelRef.current); }
    const onFocus = (event: FocusEvent) => {
      if (!panelRef.current?.contains(event.target as Node) && !triggerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); } };
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('focusin', onFocus);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('focusin', onFocus);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const choose = (state: string | null) => {
    select(state);
    setOpen(false);
  };

  return (
    <nav lang={language} className="nav" aria-label={t("Main navigation")} style={routeState ? stateThemeVars(routeState) : undefined}>
      <Link href="/" className="nav-logo" aria-label={t("Kalakriti — home")} onClick={() => { choose(null); setHash(''); }}>
        {(pathname === '/' || pathname === '/explore' || isHindiRegionPath(pathname) || isHindiGeneralPath(pathname)) && language === 'hi' ? <HindiBrand /> : <>
        <Image className="nav-brand-lockup" src="/brand/kalakriti-logo.webp" alt={t("Kalakriti — Craft, Culture, Community")} width={2149} height={732} priority sizes="(min-width: 1200px) 236px, 195px" />
        <span className="nav-brand-compact" aria-hidden="true"><Image src="/brand/kalakriti-emblem.webp" alt="" width={1254} height={1254} sizes="44px" /><span>{t("Kalakriti")}</span></span>
        </>}
      </Link>

      <div className="nav-primary-links">{links.map(item => <Link key={item.href} href={item.href} aria-current={currentPage(item.href)} onClick={() => followPage(item.href)}>{t(item.label)}</Link>)}</div>
      <div className="nav-right" ref={menuRef} onFocusCapture={event => { if (event.target instanceof Element && event.target.closest('.kk-craft-search, .kk-language-dropdown')) setOpen(false); }}>
        <div className="nav-discovery-actions"><Link className="nav-crafts-link" href="/crafts" aria-current={pathname === '/crafts' ? 'page' : undefined} onClick={() => setOpen(false)}>{t("Crafts")}</Link>
        <CraftSearch />
        <LanguageDropdown />
        <Link className="nav-explore-link" aria-label={t("Explore India")} href="/explore" aria-current={pathname === "/explore" ? "page" : undefined} onClick={() => choose(null)}><span className="nav-explore-text">{t("Explore India")}</span><Map size={14} aria-hidden="true" /></Link></div>
        {/* What is currently open, so the navbar always names the region */}
        {current && visibleRegion && (
          <span className="nav-current">
            <Motif name={current.motif} size={13} strokeWidth={2.2} />
            <span className="nav-current-name">{t(displayName(visibleRegion))}</span>
            <span className="nav-current-art">{t(current.art)}</span>
          </span>
        )}

        <div className="nav-utility-actions"><button
          ref={triggerRef}
          className="nav-menu-btn"
          type="button"
          /* Contains every visible label — States, Menu, Close — for voice control. */
          aria-label={t(open ? 'Close states menu' : 'Menu: browse pages and states')}
          aria-controls="state-navigation"
          onClick={() => open ? setOpen(false) : showMenu()}
          onKeyDown={event => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              if (open) focusFirstMenuControl(panelRef.current);
              else { focusOnOpen.current = true; showMenu(); }
            }
          }}
          aria-expanded={open}
        >
          <span className="nav-states-label">{t('States')}</span><span className="nav-mobile-label">{t(open ? 'Close' : 'Menu')}</span>
          <ChevronDown className="kk-ui-icon nav-caret" data-open={open} size={16} aria-hidden="true" />
          <span className="nav-mobile-icon" aria-hidden="true">{open ? <X size={17} /> : <Menu size={17} />}</span>
        </button>
        {open && (
          <div ref={panelRef} className="nav-menu" id="state-navigation" aria-label={t("Pages and states")}>
            <div className="nav-menu-primary" aria-label={t("Explore Kalakriti")}>{links.map(item => <Link key={item.href} href={item.href} aria-current={currentPage(item.href)} onClick={() => followPage(item.href)}>{t(item.label)}<ArrowRight size={14} aria-hidden="true" /></Link>)}<Link className="nav-menu-account" href="/login" aria-current={accountPage ? 'page' : undefined} onClick={() => setOpen(false)}>{t("Sign in")}<UserRound size={15} aria-hidden="true" /></Link></div>
            <div className="nav-menu-heading"><span><span className="kk-deva" lang="mai">मिथिलाक माटि</span><strong>{t("Explore by region")}</strong></span><span>{t("36 regional chapters")}</span></div>
            <Link className="nav-menu-all" href="/explore" onClick={() => choose(null)}><ArrowLeft className="kk-ui-icon" size={16} aria-hidden="true" />{t("All of India")}</Link>

            <div className="nav-menu-grid">
              {REGIONS.map((region, index) => (
                <section key={region.label} className="nav-menu-group">
                  <p className="nav-menu-label kk-label">{t(region.label)}</p>
                  <button className="nav-menu-region-toggle" type="button" aria-expanded={expandedRegion === region.label} aria-controls={`nav-region-${index}`} onClick={() => setExpandedRegion(current => current === region.label ? null : region.label)}>
                    <span>{t(region.label)}<small>{region.states.length}</small></span><ChevronDown size={16} aria-hidden="true" />
                  </button>
                  <ul className="nav-menu-list" id={`nav-region-${index}`} hidden={compactMenu && expandedRegion !== region.label}>
                    {region.states.map(state => {
                      const rowTheme = STATE_THEMES[state];
                      if (!rowTheme) return null;
                      const slug = slugForState(state);
                      /* Each row wears its own tradition's pigment. */
                      const rowStyle = { ['--row' as string]: rowTheme.colors.accent };
                      const inner = (
                        <>
                          <Motif name={rowTheme.motif} size={20} strokeWidth={2.2} className="nav-menu-motif" />
                          <span className="nav-menu-name">{t(displayName(state))}</span>
                          <span className="nav-menu-art">{t(rowTheme.art)}</span>
                          {slug && <ArrowRight className="kk-ui-icon nav-menu-go" size={16} aria-hidden="true" />}
                        </>
                      );

                      return (
                        <li key={state}>
                          {slug ? (
                            /* A state with its own page is a link, not a map
                               selection — so it opens the page, and it behaves
                               like a link: middle-click, ⌘-click, prefetch. */
                            <Link
                              className="nav-menu-item"
                              href={`/state/${slug}`}
                              aria-current={routeState === state ? 'page' : undefined}
                              prefetch={false}
                              style={rowStyle}
                              onClick={() => setOpen(false)}
                            >
                              {inner}
                            </Link>
                          ) : (
                            <button
                              className="nav-menu-item"
                              data-active={state === selected}
                              style={rowStyle}
                              onClick={() => choose(state)}
                            >
                              {inner}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        )}
        <CartLink /><Link className="kk-account-link" href="/login" aria-label={t("Sign in or create an account")} aria-current={accountPage ? 'page' : undefined}><UserRound size={22} aria-hidden="true" /></Link></div>
      </div>
    </nav>
  );
}
