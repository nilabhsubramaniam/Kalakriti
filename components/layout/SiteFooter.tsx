'use client';

import { useLanguage } from '@/components/language/LanguageProvider';

import { footerFarewells } from '@/lib/states/footerContent';
import { regionalJournals } from '@/lib/states/journalTheme';
import { stateThemeVars } from '@/lib/states/theme';
import { displayName } from '@/lib/stateThemes';
import Link from 'next/link';
import Image from 'next/image';
import { isHindiRegionPath, isHindiGeneralPath } from '@/lib/language/regions';
import HindiBrand from '@/components/language/HindiBrand';

export default function SiteFooter() {
  const { path: pathname, locale, language, t } = useLanguage();
  if (pathname === '/login' || pathname === '/signup') return null;
  const slug = pathname.startsWith('/state/') ? pathname.split('/')[2] : '';
  const regional = regionalJournals[slug];
  const farewell = footerFarewells[locale === 'en' ? regional?.lang ?? 'mai' : locale] ?? footerFarewells.en;
  const base = regional ? `/state/${slug}` : '/state/bihar';
  return <footer lang={language} className={`kk-site-footer ${regional?.footerClass ?? 'kk-footer-mithila'}`} style={regional ? stateThemeVars(regional.state) : undefined}><div className="kk-footer-mural" aria-hidden="true"><Image src={regional?.footerImage ?? '/images/mithila-footer-mural.webp'} alt="" fill sizes="100vw" /></div><div className="kk-site-footer-inner"><div className="kk-footer-brand"><Link href="/" aria-label={t("Kalakriti — home")}>{(pathname === '/' || pathname === '/explore' || isHindiRegionPath(pathname) || isHindiGeneralPath(pathname)) && language === 'hi' ? <HindiBrand footer /> : <Image className="kk-footer-logo" src="/brand/kalakriti-logo-reverse.webp" alt={t("Kalakriti — Craft, Culture, Community")} width={2148} height={732} sizes="(min-width: 901px) 260px, 220px" />}</Link><p className="kk-footer-native kk-deva" lang={regional?.lang ?? 'mai'}>{regional?.native ?? 'मिथिलाक माटि'}</p><p>{t("Many regions. Many hands.")}<br />{t("A shared love for things made with meaning.")}</p></div><div><h2>{t("Discover")}</h2><Link href={regional ? `${base}#collection` : '/#collections'}>{t(regional ? 'The regional edit' : 'The Mithila edit')}</Link><Link href="/crafts">{t("All crafts")}</Link><Link href="/explore">{t("By region")}</Link></div><div><h2>{t("The stories")}</h2><Link href={`${base}#culture`}>{t(regional ? 'The craft journal' : 'Culture of Bihar')}</Link><Link href={regional ? `${base}#visit` : '/#community'}>{t(regional ? 'Places to discover' : 'Artisans & farmers')}</Link><Link href={`${base}#crafts`}>{t("How it is made")}</Link></div><div><h2>{t("Kalakriti")}</h2><Link href="/#about">{t("Our idea")}</Link><Link href={base}>{t(regional ? displayName(regional.state) : 'Our first chapter')}</Link><p className="kk-footer-availability">{t("Shopping & subscriptions")}<br />{t("are coming soon.")}</p></div></div><div className="kk-site-footer-bottom"><span>© {new Date().getFullYear()}{' '}{t("Kalakriti")}</span><span>{t("Rooted in Mithila. Open to India.")}</span><span className="kk-footer-farewell"><span className="kk-footer-farewell-local" lang={farewell.lang} dir={farewell.dir}>{farewell.text}</span></span></div></footer>;
}
