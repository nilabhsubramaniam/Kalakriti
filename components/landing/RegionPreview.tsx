'use client';

import { MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useExploreLanguage } from '@/components/language/useExploreLanguage';
import { Motif } from '@/components/ornament/Motifs';
import { displayName, themeFor } from '@/lib/stateThemes';
import { slugForState } from '@/lib/states/slugs';
import { regionalJournals } from '@/lib/states/journalTheme';

interface Props { region: string; previewing: boolean; touring: boolean; onSelect: () => void }

export default function RegionPreview({ region, previewing, touring, onSelect }: Props) {
  const { language, t } = useExploreLanguage();
  const theme = themeFor(region);
  const slug = slugForState(region) ?? 'bihar';
  // The atlas identity can use a different script from the journal footer phrase.
  const nativeLanguage = /[A-Za-z]/.test(theme.script.native) ? language : region === 'Sikkim' ? 'bo' : region === 'Tripura' ? 'bn' : regionalJournals[slug]?.lang ?? 'mai';
  const image = regionalJournals[slug]?.footerImage ?? '/images/painting-study.webp';
  return <aside className="kk-region-preview" lang={language} aria-label={t('{region} cultural preview', { region: t(displayName(region)) })} data-previewing={previewing}>
    <div className="kk-region-preview-top"><p className="kk-home-eyebrow">{touring ? t('Cultural showcase') : previewing ? t('Hover preview') : t('Your regional chapter')}</p><span data-region-motif><Motif name={theme.motif} size={26} /></span></div>
    <div className="kk-region-preview-image"><Image src={image} alt={t('Regional craft illustration for {region}', { region: t(displayName(region)) })} fill sizes="(min-width: 901px) 340px, (min-width: 641px) 500px, 100vw" /></div>
    <div className="kk-region-identity"><h2>{t(displayName(region))}</h2><p className="kk-region-native kk-indic" lang={nativeLanguage} dir={region === 'Jammu & Kashmir' ? 'rtl' : undefined}>{t(theme.script.native)}</p></div>
    <p className="kk-region-description">{t(theme.description)}</p>
    <div className="kk-region-crafts" aria-label={t("Craft highlights")}>{theme.crafts.slice(0, 3).map(craft => <span key={craft}>{t(craft)}</span>)}</div>
    <Link href={`/state/${slug}`} className="kk-region-explore" onClick={onSelect}>{t('Explore {region}', { region: t(displayName(region)) })}<MapPin className="kk-ui-icon" size={18} aria-hidden="true" /></Link>
    <p className="kk-region-footnote">{t("Craft collections, stories and places to discover.")}</p>
  </aside>;
}
