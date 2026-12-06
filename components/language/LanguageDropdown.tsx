'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

/** A standalone disclosure: changing language never opens the state directory. */
export default function LanguageDropdown() {
  const { language, selectLanguage, path, t } = useLanguage();
  const id = useId();
  const root = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    window.addEventListener('pointerdown', dismiss);
    window.addEventListener('focusin', dismiss);
    return () => { window.removeEventListener('pointerdown', dismiss); window.removeEventListener('focusin', dismiss); };
  }, [open]);
  return <details ref={root} className="kk-language-dropdown" open={open} onToggle={event => setOpen(event.currentTarget.open)} onKeyDown={event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus({ preventScroll: true }); }
  }}>
    <summary ref={trigger} className="kk-language-trigger" aria-label={`${t('Language')}: ${language === 'en' ? 'English' : 'हिन्दी'}`} aria-controls={id} onKeyDown={event => {
      if (event.key === 'ArrowDown') { event.preventDefault(); setOpen(true); requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.focus()); }
    }}><span lang={language}>{language === 'en' ? 'English' : 'हिन्दी'}</span><ChevronDown size={14} aria-hidden="true" /></summary>
    <section id={id} className="kk-language-options" aria-label={t('Language')}>
      <h2>{t('Language')}</h2>
      {(['en', 'hi'] as const).map(code => <button type="button" key={code} lang={code} aria-pressed={language === code} onClick={() => { selectLanguage(code); setOpen(false); trigger.current?.focus({ preventScroll: true }); }}><span>{code === 'en' ? 'English' : 'हिन्दी'}</span>{language === code && <Check size={18} aria-hidden="true" />}</button>)}
      <p>{t('Hindi is available for the homepage, Bihar, Jammu & Kashmir, West Bengal, Odisha, Jharkhand, Uttar Pradesh, Uttarakhand, Himachal Pradesh, Madhya Pradesh, Chhattisgarh, Punjab, Haryana, Delhi, Chandigarh, Kerala, Karnataka, Tamil Nadu, Andhra Pradesh, Telangana, Puducherry, Andaman & Nicobar, Lakshadweep, Rajasthan, Gujarat, Maharashtra, Goa, Dadra & Nagar Haveli, Daman & Diu, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, Sikkim and navigation.')}</p>
    </section>
  </details>;
}
